import { timingSafeEqual } from "node:crypto";
import { isIP } from "node:net";
import nodemailer from "nodemailer";
import { handleContact } from "./contact.mjs";

const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const gmailHost = "smtp.gmail.com";
const portfolioInbox = "oyebodej2@gmail.com";

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (character) => entities[character]);
}

function formatEmail({ name, email, message }) {
  const replyAddress = encodeURIComponent(email).replace("%40", "@");
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r\n|\r|\n/g, "<br>");

  return {
    subject: "New message from your portfolio",
    replyTo: { name, address: email },
    text: `New portfolio message\n\nFrom: ${name} <${email}>\n\n${message}`,
    html: `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;background:#f1efe8;color:#1b1b19;font:16px/1.55 Arial,sans-serif">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f1efe8">
    <tr><td align="center" style="padding:24px 12px">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;background:#fff;border:1px solid #cbc8bf;border-radius:12px">
        <tr><td style="padding:24px 24px 19px;background:#1b1b19;color:#f1efe8;border-radius:11px 11px 0 0">
          <p style="margin:0 0 3px;color:#ff9279;font-size:14px;font-weight:bold">Johnson Oyebode</p>
          <h1 style="margin:0;font-size:26px;line-height:1.2">New portfolio message</h1>
        </td></tr>
        <tr><td style="padding:24px">
          <p style="margin:0 0 3px;font-size:16px"><strong>${safeName}</strong></p>
          <p style="margin:0 0 18px;overflow-wrap:anywhere"><a href="mailto:${replyAddress}" style="color:#ad371f">${safeEmail}</a></p>
          <div style="background:#f1efe8;padding:17px;border-radius:7px;overflow-wrap:anywhere">${safeMessage}</div>
          <p style="margin:22px 0 0"><a href="mailto:${replyAddress}" style="display:inline-block;background:#1b1b19;color:#f1efe8;padding:10px 17px;border-radius:20px;text-decoration:none;font-weight:bold">Reply to ${safeName}</a></p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`,
  };
}

export function createSmtpDelivery(env) {
  const host = env.SMTP_HOST?.trim() || gmailHost;
  const gmail = host.toLowerCase() === gmailHost;
  const user = env.SMTP_USER?.trim() || (gmail ? portfolioInbox : "");
  const password = env.SMTP_PASS || "";
  const pass = gmail ? password.replace(/\s/g, "") : password;
  const port = Number(env.SMTP_PORT?.trim() || 587);
  const from = env.SMTP_FROM?.trim() || user;
  const to = env.CONTACT_TO?.trim() || portfolioInbox;

  if (!user || !pass.trim() || !Number.isInteger(port) || port < 1 || port > 65535 || port === 25) {
    return undefined;
  }

  const transport = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 6000,
    socketTimeout: 10000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });

  return async (message) => {
    const result = await transport.sendMail({
      ...formatEmail(message),
      from: { name: "Johnson Oyebode Portfolio", address: from },
      to,
    });

    if (!result.accepted.length) throw new Error("SMTP rejected the recipient");
  };
}

export function handleSmtpContact(request, directIp) {
  const secret = process.env.CONTACT_RELAY_SECRET;
  const authorization = request.headers.get("authorization");
  let trustedRelay = false;

  if (secret && authorization) {
    const expected = Buffer.from(`Bearer ${secret}`);
    const supplied = Buffer.from(authorization);
    trustedRelay = expected.length === supplied.length && timingSafeEqual(expected, supplied);
  }

  const clientIp = trustedRelay ? request.headers.get("x-contact-client-ip") : directIp;
  return handleContact(request, {
    deliver: createSmtpDelivery(process.env),
    clientIp: clientIp && isIP(clientIp) ? clientIp : undefined,
    trustedRelay,
  });
}
