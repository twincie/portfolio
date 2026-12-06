"use client";

import { useRef, useState, type FormEvent } from "react";
import Icon from "./Icon";

type FormStatus = "idle" | "sending" | "sent" | "invalid" | "limited" | "failed";

const feedback: Partial<Record<FormStatus, string>> = {
  sent: "Your message is on its way. Thanks for reaching out.",
  invalid: "Check your name, email address, and message, then try again.",
  limited: "You’ve sent several messages recently. Please wait a few minutes or email me directly.",
  failed: "I couldn’t send your message. Your text is still here. Try again or email me directly.",
};

export default function ContactForm() {
  const sending = useRef(false);
  const [status, setStatus] = useState<FormStatus>("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    sending.current = true;
    setStatus("sending");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });

      if (response.status === 200 && (await response.json()).sent === true) {
        form.reset();
        setStatus("sent");
      } else if (response.status === 400) {
        setStatus("invalid");
      } else if (response.status === 429) {
        setStatus("limited");
      } else {
        setStatus("failed");
      }
    } catch {
      setStatus("failed");
    } finally {
      sending.current = false;
    }
  }

  return (
    <form className="contact-form" action="/api/contact" method="post" onSubmit={submit} aria-labelledby="contact-form-title">
      <h3 id="contact-form-title">Send a message</h3>
      <fieldset disabled={status === "sending"}>
        <div className="contact-fields">
          <label>
            Your name
            <input name="name" autoComplete="name" maxLength={100} required />
          </label>
          <label>
            Email address
            <input type="email" name="email" autoComplete="email" maxLength={254} required />
          </label>
          <label className="message-field">
            Message
            <textarea name="message" rows={5} maxLength={4000} required />
          </label>
        </div>
        <div hidden>
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <button className="primary-link" type="submit">
          <Icon name="send" /> {status === "sending" ? "Sending…" : "Send message"}
        </button>
      </fieldset>
      <p className="contact-feedback" role="status" data-status={status}>{feedback[status]}</p>
    </form>
  );
}
