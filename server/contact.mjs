const maxBodyLength = 28_000;
const emailAddress = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i;
const rateWindowMs = 10 * 60 * 1000;
const recentRequests = new Map();

function respond(status, body, headers = {}) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

async function readPayload(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;

  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let json = "";

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return { value: JSON.parse(json + decoder.decode()) };

      size += value.byteLength;
      if (size > maxBodyLength) {
        await reader.cancel();
        return { tooLarge: true };
      }
      json += decoder.decode(value, { stream: true });
    }
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

function checkRateLimit(clientIp) {
  const key = clientIp || "unknown";
  const limit = clientIp ? 5 : 20;
  const now = Date.now();
  for (const [ip, entry] of recentRequests) {
    if (entry.expiresAt <= now) recentRequests.delete(ip);
    else break;
  }

  const existing = recentRequests.get(key);
  if (!existing) {
    if (recentRequests.size >= 1024) return rateWindowMs / 1000;
    recentRequests.set(key, { count: 1, expiresAt: now + rateWindowMs });
    return 0;
  }

  if (existing.count >= limit) return Math.ceil((existing.expiresAt - now) / 1000);
  existing.count += 1;
  return 0;
}

export async function handleContact(request, { deliver, clientIp, trustedRelay = false }) {
  if (request.method !== "POST") {
    return respond(405, { sent: false }, { Allow: "POST" });
  }

  if (!trustedRelay && request.headers.get("origin") !== new URL(request.url).origin) {
    return respond(403, { sent: false });
  }

  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return respond(415, { sent: false });
  }

  if (Number(request.headers.get("content-length")) > maxBodyLength) {
    return respond(413, { sent: false });
  }

  const payload = await readPayload(request);
  if (payload?.tooLarge) return respond(413, { sent: false });

  const fields = payload?.value;
  if (!fields || typeof fields !== "object" || Array.isArray(fields)) {
    return respond(400, { sent: false });
  }

  if (typeof fields.website === "string" && fields.website.trim()) {
    return respond(200, { sent: true });
  }

  const name = typeof fields.name === "string" ? fields.name.trim() : "";
  const email = typeof fields.email === "string" ? fields.email.trim() : "";
  const message = typeof fields.message === "string" ? fields.message.trim() : "";

  if (!name || name.length > 100 || /[\r\n\t]/.test(name)
    || email.length > 254 || !emailAddress.test(email)
    || !message || message.length > 4000) {
    return respond(400, { sent: false });
  }

  if (!deliver) {
    console.error("Portfolio contact delivery is not configured");
    return respond(503, { sent: false });
  }

  const retryAfter = checkRateLimit(clientIp);
  if (retryAfter) return respond(429, { sent: false }, { "Retry-After": String(retryAfter) });

  try {
    await deliver({ name, email, message });
    return respond(200, { sent: true });
  } catch (error) {
    const code = typeof error?.code === "string" && /^[A-Z_]{2,25}$/.test(error.code)
      ? error.code
      : "UNKNOWN";
    console.error("Portfolio contact delivery failed", code);
    return respond(502, { sent: false });
  }
}
