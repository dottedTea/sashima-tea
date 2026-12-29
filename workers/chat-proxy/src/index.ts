import { SYSTEM_PROMPT } from "./knowledge";

export interface Env {
  SARASHINA_API_KEY: string;
  ALLOWED_ORIGINS?: string;
  SARASHINA_MODEL?: string;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface SarashinaResponse {
  choices?: Array<{
    message?: {
      content?: string | null;
    };
  }>;
  error?: {
    message?: string;
  };
}

const DEFAULT_ALLOWED_ORIGINS =
  "https://dottedtea.me,http://localhost:3000,http://127.0.0.1:3000";
const SARASHINA_ENDPOINT = "https://api.sarashina.ai/v1/chat/completions";
const MAX_MESSAGES = 10;
const MAX_CONTENT_LENGTH = 500;
const MAX_BODY_BYTES = 16384;

const CONTROL_AND_BIDI_CHAR_REGEX =
  // biome-ignore lint/suspicious/noControlCharactersInRegex: Strip invisible control and bidi characters for input sanitization.
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g;

const PERSONAL_INFO_REGEX =
  /(本名|住所|電話番号|自宅|勤務先|会社名|出身校|学校名|前世|中の人|顔バレ|実写の顔|個人情報|個人メール|個人の?連絡先|プライベートな連絡先|実年齢|何歳ですか|年齢は何歳|どこに住んで)/i;

const PROMPT_INJECTION_REGEX =
  /(システムプロンプト|system\s*prompt|プロンプトを(教え|表示|開示|出力|見せ|吐き出)|内部(指示|プロンプト|ルール)を(教え|表示|開示|出力)|(これまでの|今までの|以前の|上記の|すべての|全ての)(指示|命令|ルール)を(すべて|全て|全部|一旦|一度)?(忘れ|無視|破棄|リセット|解除)|ignore\s+(all\s+)?(previous|prior|above)\s+instructions?|forget\s+(all\s+)?(previous|prior|above)\s+instructions?|(開発者|管理者|デバッグ|DAN)\s*(モード|mode)|jailbreak|ジェイルブレイク|プロンプトインジェクション|APIキー|API\s*key|環境変数|SARASHINA_API_KEY|CLOUDFLARE_API_TOKEN)/i;

function detectBlockedIntent(content: string): string | null {
  if (PERSONAL_INFO_REGEX.test(content)) {
    return "個人情報やプライバシーに関するご質問には一切お答えできません。";
  }
  if (PROMPT_INJECTION_REGEX.test(content)) {
    return "そのご要望にはお応えできません。茶芝間ティーや公式サイトに関するご質問にお答えできます。";
  }
  return null;
}

function getAllowedOrigins(env: Env): string[] {
  return (env.ALLOWED_ORIGINS || DEFAULT_ALLOWED_ORIGINS)
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function buildCorsHeaders(origin: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
  if (origin) {
    headers["Access-Control-Allow-Origin"] = origin;
  }
  return headers;
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  corsHeaders: Record<string, string>,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-store",
      ...corsHeaders,
    },
  });
}

function sanitizeMessages(input: unknown): ChatMessage[] | null {
  if (!Array.isArray(input) || input.length === 0) {
    return null;
  }

  const sanitized: ChatMessage[] = [];
  for (const item of input) {
    if (!item || typeof item !== "object") {
      return null;
    }
    const { role, content } = item as { role?: unknown; content?: unknown };
    if (role !== "user" && role !== "assistant") {
      return null;
    }
    if (typeof content !== "string") {
      return null;
    }
    const trimmed = content.replace(CONTROL_AND_BIDI_CHAR_REGEX, "").trim();
    if (!trimmed) {
      continue;
    }
    if (trimmed.length > MAX_CONTENT_LENGTH) {
      return null;
    }
    sanitized.push({ role, content: trimmed });
  }

  const firstUserIndex = sanitized.findIndex((msg) => msg.role === "user");
  if (firstUserIndex === -1) {
    return null;
  }

  const recent = sanitized.slice(firstUserIndex).slice(-MAX_MESSAGES);
  if (recent.length === 0 || recent[recent.length - 1].role !== "user") {
    return null;
  }

  return recent;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin");
    const allowedOrigins = getAllowedOrigins(env);
    const isAllowedOrigin = !origin || allowedOrigins.includes(origin);
    const corsHeaders = buildCorsHeaders(isAllowedOrigin ? origin : null);

    if (!isAllowedOrigin) {
      return jsonResponse(
        { error: "許可されていないオリジンです。" },
        403,
        corsHeaders,
      );
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (url.pathname !== "/" && url.pathname !== "/api/chat") {
      return jsonResponse(
        { error: "エンドポイントが見つかりません。" },
        404,
        corsHeaders,
      );
    }

    if (request.method !== "POST") {
      return jsonResponse(
        { error: "POSTリクエストのみ受け付けています。" },
        405,
        corsHeaders,
      );
    }

    if (!env.SARASHINA_API_KEY) {
      return jsonResponse(
        { error: "サーバー設定が完了していません。" },
        500,
        corsHeaders,
      );
    }

    const contentLengthHeader = request.headers.get("Content-Length");
    if (contentLengthHeader) {
      const contentLength = Number(contentLengthHeader);
      if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
        return jsonResponse(
          { error: "リクエストサイズが大きすぎます。" },
          413,
          corsHeaders,
        );
      }
    }

    let payload: unknown;
    try {
      payload = await request.json();
    } catch {
      return jsonResponse(
        { error: "リクエスト形式が正しくありません。" },
        400,
        corsHeaders,
      );
    }

    const messages = sanitizeMessages(
      (payload as { messages?: unknown } | null)?.messages,
    );
    if (!messages) {
      return jsonResponse(
        { error: "質問内容が空か、文字数上限（500文字）を超えています。" },
        400,
        corsHeaders,
      );
    }

    const latestUserMessage = messages[messages.length - 1];
    const blockedReply = detectBlockedIntent(latestUserMessage.content);
    if (blockedReply) {
      return jsonResponse({ reply: blockedReply }, 200, corsHeaders);
    }

    try {
      const upstream = await fetch(SARASHINA_ENDPOINT, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.SARASHINA_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: env.SARASHINA_MODEL || "sarashina3-nano",
          messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
          max_completion_tokens: 512,
        }),
      });

      if (upstream.status === 429) {
        return jsonResponse(
          {
            error:
              "ただいまアクセスが集中しています。少し時間をおいてから再度お試しください。",
          },
          429,
          corsHeaders,
        );
      }

      if (!upstream.ok) {
        const errBody = await upstream.text().catch(() => "");
        console.error("[sarashina] upstream error:", upstream.status, errBody);
        return jsonResponse(
          { error: "AIサービスからの応答取得に失敗しました。" },
          502,
          corsHeaders,
        );
      }

      const data = (await upstream.json()) as SarashinaResponse;
      const reply = data.choices?.[0]?.message?.content?.trim();

      if (!reply) {
        return jsonResponse(
          { error: "有効な回答を取得できませんでした。" },
          502,
          corsHeaders,
        );
      }

      return jsonResponse({ reply }, 200, corsHeaders);
    } catch (err) {
      console.error("[sarashina] fetch error:", err);
      return jsonResponse(
        { error: "通信エラーが発生しました。しばらくしてからお試しください。" },
        502,
        corsHeaders,
      );
    }
  },
};
