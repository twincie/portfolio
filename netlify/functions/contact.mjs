import { handleSmtpContact } from "../../server/contact-smtp.mjs";

export const config = { path: "/api/contact" };

export default function contact(request, context) {
  return handleSmtpContact(request, context.ip);
}
