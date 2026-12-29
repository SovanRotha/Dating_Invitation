// Finds your Telegram chat, saves its id in .env.local and sends a test message.
import { readFileSync, writeFileSync } from "node:fs";

const FILE = ".env.local";
const stop = (message) => { console.log(message); process.exit(1); };
let env = "";
try { env = readFileSync(FILE, "utf8"); } catch { stop(`Create ${FILE} first, with this line:\nTELEGRAM_BOT_TOKEN=your-token`); }
const token = env.match(/^TELEGRAM_BOT_TOKEN=["']?([^"'\s]+)/m)?.[1];
if (!token) stop(`Paste your bot token after TELEGRAM_BOT_TOKEN= in ${FILE}, save it, and run this again.`);

const call = async (method, body) => {
  const answer = await fetch(`https://api.telegram.org/bot${token}/${method}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body ?? {}) })
    .then((r) => r.json()).catch(() => stop("Telegram couldn't be reached. Check your internet connection."));
  if (!answer.ok) stop(`Telegram refused: ${answer.description}. Check the token.`);
  return answer.result;
};

const chats = (await call("getUpdates")).map((u) => u.message?.chat).filter((c) => c?.type === "private");
const chat = chats.at(-1);
if (!chat) stop("No message found yet. Open your bot in Telegram, press Start, send it any message, then run this again.");

const line = `TELEGRAM_CHAT_ID=${chat.id}`;
writeFileSync(FILE, /^TELEGRAM_CHAT_ID=.*$/m.test(env) ? env.replace(/^TELEGRAM_CHAT_ID=.*$/m, line) : `${env.trimEnd()}\n${line}\n`);
await call("sendMessage", { chat_id: chat.id, text: "💌 It works. I'll tell you here when she confirms the date." });
console.log(`Done. Alerts go to ${chat.first_name ?? "your chat"}. Check Telegram for the test message.`);
