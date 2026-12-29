import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";

const PUBLIC_DIR = path.resolve(process.cwd(), ".output/public");
const INDEX_HTML = path.join(PUBLIC_DIR, "index.html");
const TARGET_PATHS = ["/", "/faq/", "/gallery/", "/ibamon/"];
const VIEWPORTS = ["1280x800", "390x844"];

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".woff2": "font/woff2",
  ".json": "application/json; charset=utf-8",
  ".ico": "image/x-icon",
  ".webmanifest": "application/manifest+json; charset=utf-8",
};

if (!fs.existsSync(INDEX_HTML)) {
  console.error(
    "Missing .output/public/index.html. Run `pnpm run generate` first.",
  );
  process.exit(1);
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url ?? "/", "http://127.0.0.1");
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(reqUrl.pathname);
  } catch {
    res.writeHead(400);
    res.end("Bad Request");
    return;
  }

  let filePath = path.resolve(PUBLIC_DIR, `.${decodedPath}`);
  if (
    filePath !== PUBLIC_DIR &&
    !filePath.startsWith(`${PUBLIC_DIR}${path.sep}`)
  ) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, "index.html");
  } else if (!fs.existsSync(filePath) && !path.extname(filePath)) {
    const nestedIndex = path.join(filePath, "index.html");
    if (fs.existsSync(nestedIndex)) {
      filePath = nestedIndex;
    }
  }

  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    res.writeHead(404);
    res.end("Not Found");
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    "Content-Type": MIME_TYPES[ext] ?? "application/octet-stream",
  });
  fs.createReadStream(filePath).pipe(res);
});

const runCommand = (cmd, args) =>
  new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: "inherit" });
    child.once("error", reject);
    child.once("close", (code) => resolve(code ?? 1));
  });

let exitCode = 0;

try {
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });

  const address = server.address();
  if (!address || typeof address === "string") {
    throw new Error("Failed to bind local preview server.");
  }

  const baseUrl = `http://127.0.0.1:${address.port}`;
  const urls = TARGET_PATHS.map((p) => `${baseUrl}${p}`);
  const pnpmCmd = process.platform === "win32" ? "pnpm.cmd" : "pnpm";

  for (const viewport of VIEWPORTS) {
    console.log(`\n=== Impeccable URL scan (${viewport}) ===`);
    const status = await runCommand(pnpmCmd, [
      "exec",
      "impeccable",
      "detect",
      "--viewport",
      viewport,
      ...urls,
    ]);

    if (status === 1) {
      exitCode = 1;
    } else if (status === 2 && exitCode !== 1) {
      exitCode = 2;
    } else if (status !== 0 && exitCode !== 1) {
      exitCode = 1;
    }
  }
} finally {
  await new Promise((resolve) => server.close(resolve));
}

process.exit(exitCode);
