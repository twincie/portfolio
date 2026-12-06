import { handleSmtpContact } from "../server/contact-smtp.mjs";

export default {
  fetch(request) {
    return handleSmtpContact(request, request.headers.get("x-vercel-forwarded-for"));
  },
};
