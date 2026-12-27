<script setup lang="ts">
type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const INITIAL_GREETING =
  "こんにちは。茶芝間ティー公式サイトの案内AIです。活動内容や実績、イバモン企画、お仕事のご依頼方法など、お気軽にご質問ください。";

const SUGGESTED_QUESTIONS = [
  "どんな活動をしているの？",
  "イバモン企画について教えて",
  "お仕事のご依頼方法は？",
] as const;

const config = useRuntimeConfig();
const messages = useState<ChatMessage[]>("sashima-chat-messages", () => [
  { role: "assistant", content: INITIAL_GREETING },
]);

const input = ref<string>("");
const isLoading = ref<boolean>(false);
const errorMessage = ref<string>("");
const messagesEl = ref<HTMLElement | null>(null);

const hasConversation = computed(() =>
  messages.value.some((msg) => msg.role === "user"),
);

const scrollToBottom = async () => {
  await nextTick();
  if (messagesEl.value) {
    messagesEl.value.scrollTop = messagesEl.value.scrollHeight;
  }
};

const resetChat = () => {
  messages.value = [{ role: "assistant", content: INITIAL_GREETING }];
  errorMessage.value = "";
  input.value = "";
};

const sendMessage = async (rawText?: string) => {
  const text = (rawText ?? input.value).trim();
  if (!text || isLoading.value) return;

  errorMessage.value = "";

  const apiUrl = config.public.chatApiUrl;
  if (!apiUrl) {
    errorMessage.value =
      "現在チャットボットは準備中です（APIエンドポイント未設定）。";
    return;
  }

  messages.value.push({ role: "user", content: text });
  if (!rawText) {
    input.value = "";
  }
  isLoading.value = true;
  await scrollToBottom();

  try {
    const historyToSend = messages.value.slice(1).slice(-10);
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ messages: historyToSend }),
    });

    const data = (await response.json().catch(() => null)) as {
      reply?: string;
      error?: string;
    } | null;

    if (!response.ok || !data?.reply) {
      errorMessage.value =
        data?.error || "回答の取得に失敗しました。時間をおいて再度お試しください。";
      return;
    }

    messages.value.push({ role: "assistant", content: data.reply });
  } catch {
    errorMessage.value =
      "通信エラーが発生しました。接続状況をご確認のうえ再度お試しください。";
  } finally {
    isLoading.value = false;
    await scrollToBottom();
  }
};
</script>

<template>
  <section
    aria-label="公式サイト案内チャットボット"
    class="rounded-[8px] bg-[#FAF6EC] border-2 border-[#2C3820]/30 shadow-sm overflow-hidden text-[#2C3820]"
  >
    <!-- ヘッダーバー -->
    <div class="bg-[#2C3820] text-[#FAF6EC] px-4 py-3 flex items-center justify-between gap-2">
      <div class="flex items-center gap-2 min-w-0">
        <span class="w-1 h-4 rounded-sm bg-[#C8DAAA] shrink-0" aria-hidden="true" />
        <p class="font-serif font-bold text-sm leading-none truncate">
          サイト案内AI
        </p>
        <span class="font-mono text-[10px] tracking-[0.08em] text-[#C8DAAA]/80 shrink-0">
          Sarashina
        </span>
      </div>

      <button
        v-if="hasConversation"
        type="button"
        class="text-xs font-medium text-[#F0EAD6]/80 hover:text-[#FAF6EC] hover:underline underline-offset-4 dads-focus rounded px-1 shrink-0"
        @click="resetChat"
      >
        リセット
      </button>
    </div>

    <!-- メッセージログ -->
    <div
      ref="messagesEl"
      class="p-4 space-y-3 max-h-56 overflow-y-auto"
      aria-live="polite"
    >
      <div
        v-for="(msg, index) in messages"
        :key="index"
        class="flex"
        :class="msg.role === 'user' ? 'justify-end' : 'justify-start'"
      >
        <p
          class="max-w-[85%] rounded-[8px] px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap break-words"
          :class="
            msg.role === 'user'
              ? 'bg-[#2C3820] text-[#FAF6EC]'
              : 'bg-[#DCE4D1]/70 text-[#2C3820]'
          "
        >
          {{ msg.content }}
        </p>
      </div>

      <!-- よくある質問（初期表示のみ） -->
      <div v-if="!hasConversation" class="flex flex-wrap gap-2 pt-1">
        <button
          v-for="question in SUGGESTED_QUESTIONS"
          :key="question"
          type="button"
          class="min-h-[32px] px-3 py-1 text-xs font-medium rounded-[6px] bg-white border border-[#879A6B] text-[#2C3820] hover:bg-[#DCE4D1]/60 transition-colors cursor-pointer dads-focus"
          @click="sendMessage(question)"
        >
          {{ question }}
        </button>
      </div>

      <!-- ローディング表示 -->
      <div v-if="isLoading" class="flex justify-start">
        <p class="rounded-[8px] px-3 py-2 text-xs font-medium bg-[#DCE4D1]/70 text-[#4A5A3A]">
          回答を作成中...
        </p>
      </div>

      <!-- エラー表示 -->
      <p
        v-if="errorMessage"
        role="alert"
        class="rounded-[6px] px-3 py-2 text-xs leading-relaxed bg-[#7A1F1F]/10 border border-[#7A1F1F]/30 text-[#7A1F1F]"
      >
        {{ errorMessage }}
      </p>
    </div>

    <!-- 入力フォーム -->
    <form
      class="p-3 border-t border-[#879A6B]/30 bg-white/70 flex items-center gap-2"
      @submit.prevent="sendMessage()"
    >
      <label for="sashima-chat-input" class="sr-only">
        茶芝間ティーに関する質問
      </label>
      <input
        id="sashima-chat-input"
        v-model="input"
        type="text"
        maxlength="500"
        placeholder="質問を入力..."
        :disabled="isLoading"
        class="flex-1 min-w-0 min-h-[40px] px-3 py-2 text-sm rounded-[6px] bg-white border border-[#879A6B]/70 text-[#2C3820] placeholder:text-[#4A5A3A]/60 disabled:opacity-60 dads-focus"
      />
      <button
        type="submit"
        :disabled="isLoading || !input.trim()"
        class="min-h-[40px] px-4 py-2 text-sm font-bold rounded-[6px] bg-[#2C3820] text-[#FAF6EC] hover:bg-[#1E2A14] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed dads-focus shrink-0"
      >
        送信
      </button>
    </form>

    <!-- 免責注記 -->
    <p class="px-4 py-2 text-[11px] leading-snug text-[#4A5A3A] border-t border-[#879A6B]/20 bg-[#FAF6EC]">
      ※ AIによる自動応答です。正確な情報はお問い合わせフォームよりご確認ください。
    </p>
  </section>
</template>
