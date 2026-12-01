import type { IncomingMessage, ServerResponse } from "node:http";
import type { Plugin } from "vite";

type OrderItem = { id: string; title: string; author: string; quantity: number };

const bookPrices: Record<string, number> = {
  "otkan-kunlar": 68_000,
  "atomic-habits": 89_000,
  alchemist: 59_000,
  "mehrobdan-chayon": 62_000,
  "little-prince": 54_000,
  "ikki-eshik-orasi": 72_000,
  "rich-dad-poor-dad": 78_000,
  sapiens: 112_000,
};

const ipAttempts = new Map<string, { count: number; resetAt: number }>();

function json(response: ServerResponse, status: number, body: Record<string, unknown>) {
  response.statusCode = status;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "no-store");
  response.end(JSON.stringify(body));
}

function cleanText(value: unknown, maxLength: number) {
  return typeof value === "string"
    ? value.trim().replace(/[\u0000-\u001f\u007f]/g, " ").slice(0, maxLength)
    : "";
}

async function readBody(request: IncomingMessage) {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of request) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buffer.length;
    if (size > 16_000) throw new Error("payload_too_large");
    chunks.push(buffer);
  }
  const payload: unknown = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) throw new Error("invalid_json");
  return payload as Record<string, unknown>;
}

function isRateLimited(request: IncomingMessage) {
  const ip = request.socket.remoteAddress ?? "unknown";
  const now = Date.now();
  const existing = ipAttempts.get(ip);
  if (!existing || existing.resetAt <= now) {
    ipAttempts.set(ip, { count: 1, resetAt: now + 60_000 });
    return false;
  }
  existing.count += 1;
  return existing.count > 8;
}

function makeOrderItems(value: unknown): OrderItem[] | null {
  if (!Array.isArray(value) || value.length === 0 || value.length > 20) return null;
  const items: OrderItem[] = [];
  for (const entry of value) {
    if (!entry || typeof entry !== "object") return null;
    const item = entry as Record<string, unknown>;
    const id = cleanText(item.id, 60);
    const title = cleanText(item.title, 100);
    const author = cleanText(item.author, 100);
    const quantity = Number(item.quantity);
    if (!bookPrices[id] || !title || !author || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) return null;
    items.push({ id, title, author, quantity });
  }
  return items;
}

async function handleOrder(request: IncomingMessage, response: ServerResponse, env: Record<string, string>) {
  if (request.method !== "POST") return json(response, 405, { code: "method_not_allowed" });
  if (isRateLimited(request)) return json(response, 429, { code: "too_many_requests" });

  let payload: Record<string, unknown>;
  try {
    payload = await readBody(request);
  } catch (error) {
    const code = error instanceof Error && error.message === "payload_too_large" ? "payload_too_large" : "invalid_json";
    return json(response, code === "payload_too_large" ? 413 : 400, { code });
  }

  const name = cleanText(payload.name, 80);
  const phone = cleanText(payload.phone, 40);
  const address = cleanText(payload.address, 240);
  const note = cleanText(payload.note, 500);
  const language = payload.language === "en" || payload.language === "ru" ? payload.language : "uz";
  const items = makeOrderItems(payload.items);

  if (cleanText(payload.website, 120) || name.length < 2 || phone.length < 5 || address.length < 4 || !items) {
    return json(response, 400, { code: "invalid_order" });
  }

  const botToken = env.TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN;
  const chatId = env.TELEGRAM_CHAT_ID || process.env.TELEGRAM_CHAT_ID;
  if (!/^\d+:[A-Za-z0-9_-]{20,}$/.test(botToken ?? "") || !/^(?:-?\d+|@[A-Za-z0-9_]+)$/.test(chatId ?? "")) {
    return json(response, 503, { code: "telegram_not_configured" });
  }

  const total = items.reduce((sum, item) => sum + bookPrices[item.id] * item.quantity, 0);

  const message = [
    "📚 Yangi Birlik Books buyurtmasi",
    `Til: ${language.toUpperCase()}`,
    `Ism: ${name}`,
    `Telefon: ${phone}`,
    `Manzil: ${address}`,
    "Kitoblar:",
    ...items.map((item) => `• ${item.title} — ${item.author} × ${item.quantity} · ${(bookPrices[item.id] * item.quantity).toLocaleString("uz-UZ")} so‘m`),
    `Jami: ${total.toLocaleString("uz-UZ")} so‘m`,
    note ? `Izoh: ${note}` : "",
  ].filter(Boolean).join("\n");

  try {
    const telegramResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: message }),
      signal: AbortSignal.timeout(8_000),
    });
    const telegramResult = await telegramResponse.json().catch(() => null) as { ok?: boolean } | null;
    if (!telegramResponse.ok || !telegramResult?.ok) {
      return json(response, 502, { code: "telegram_delivery_failed" });
    }
    return json(response, 200, { ok: true });
  } catch {
    return json(response, 502, { code: "telegram_unreachable" });
  }
}

export function orderApiPlugin(env: Record<string, string>): Plugin {
  return {
    name: "birlik-order-api",
    configureServer(server) {
      server.middlewares.use("/api/orders", (request, response) => {
        void handleOrder(request, response, env).catch(() => {
          json(response, 500, { code: "internal_error" });
        });
      });
    },
  };
}
