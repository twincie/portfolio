import assert from "node:assert/strict";
import test from "node:test";
import nodemailer from "nodemailer";
import { createSmtpDelivery } from "../server/contact-smtp.mjs";
import { handleContact } from "../server/contact.mjs";

const origin = "https://portfolio.example";
const validFields = { name: "Ada", email: "ada@example.com", message: "Hello from the portfolio." };

function contactRequest(fields, headers = {}) {
  return new Request(origin + "/api/contact", {
    method: "POST",
    headers: { origin, "content-type": "application/json", ...headers },
    body: JSON.stringify(fields),
  });
}

test("uses the portfolio's Gmail account when only the app password is configured", async (t) => {
  const sendMail = t.mock.fn(async () => ({ accepted: ["oyebodej2@gmail.com"] }));
  const createTransport = t.mock.method(nodemailer, "createTransport", () => ({ sendMail }));
  const deliver = createSmtpDelivery({ SMTP_PASS: "abcd efgh ijkl mnop" });
  assert.equal(typeof deliver, "function");
  await deliver(validFields);

  const [settings] = createTransport.mock.calls[0].arguments;
  assert.equal(settings.host, "smtp.gmail.com");
  assert.equal(settings.port, 587);
  assert.equal(settings.requireTLS, true);
  assert.deepEqual(settings.auth, { user: "oyebodej2@gmail.com", pass: "abcdefghijklmnop" });
  const [mail] = sendMail.mock.calls[0].arguments;
  assert.equal(mail.to, "oyebodej2@gmail.com");
  assert.equal(mail.replyTo.address, validFields.email);
});

test("requires the SMTP password and keeps explicit provider settings", (t) => {
  const createTransport = t.mock.method(nodemailer, "createTransport", () => ({}));
  assert.equal(createSmtpDelivery({}), undefined);
  assert.equal(createSmtpDelivery({ SMTP_HOST: "smtp.example.com", SMTP_PASS: "testing" }), undefined);
  assert.equal(createTransport.mock.callCount(), 0);

  createSmtpDelivery({ SMTP_HOST: "smtp.example.com", SMTP_USER: "relay@example.com", SMTP_PASS: "word with spaces", SMTP_PORT: "465" });
  const [settings] = createTransport.mock.calls[0].arguments;
  assert.equal(settings.host, "smtp.example.com");
  assert.equal(settings.secure, true);
  assert.equal(settings.auth.pass, "word with spaces");
});

test("passes only normalized contact fields to the server-side delivery function", async () => {
  const received = [];
  const response = await handleContact(contactRequest({
    ...validFields,
    name: "  Ada  ",
    to: "other@example.com",
  }), { deliver: (message) => received.push(message) });

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { sent: true });
  assert.deepEqual(received, [validFields]);
});

test("rejects invalid and cross-origin submissions before attempting delivery", async () => {
  const deliver = () => assert.fail("An invalid request must never reach delivery");
  const badPayload = await handleContact(contactRequest({
    ...validFields,
    name: "Ada\r\nBcc: other@example.com",
  }), { deliver });

  const crossOrigin = await handleContact(contactRequest(validFields, {
    origin: "https://other.example",
  }), { deliver });

  const oversized = await handleContact(contactRequest({
    ...validFields,
    message: "x".repeat(29_000),
  }), { deliver });

  assert.equal(badPayload.status, 400);
  assert.equal(crossOrigin.status, 403);
  assert.equal(oversized.status, 413);
});

test("discards honeypot submissions and reports unavailable delivery for valid messages", async () => {
  const trapped = await handleContact(contactRequest({
    ...validFields,
    website: "https://example.com",
  }), { deliver: () => assert.fail("Honeypot submissions must never send email") });
  assert.equal(trapped.status, 200);

  const unavailable = await handleContact(contactRequest(validFields), {});
  assert.equal(unavailable.status, 503);
  assert.deepEqual(await unavailable.json(), { sent: false });
});

test("limits repeated sends before opening more SMTP connections", async () => {
  const clientIp = "192.0.2.42";
  let sends = 0;
  const options = { clientIp, deliver: () => { sends += 1; } };
  for (let count = 0; count < 5; count += 1) {
    assert.equal((await handleContact(contactRequest(validFields), options)).status, 200);
  }

  const limited = await handleContact(contactRequest(validFields), options);
  assert.equal(limited.status, 429);
  assert.ok(Number(limited.headers.get("Retry-After")) > 0);
  assert.equal(sends, 5);
});
