/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";
import { handleContact } from "../server/contact.mjs";

interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  CONTACT_RELAY_URL?: string;
  CONTACT_RELAY_SECRET?: string;
  IMAGES?: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact" || url.pathname === "/api/contact/") {
      const { CONTACT_RELAY_URL: relayUrl, CONTACT_RELAY_SECRET: secret } = env;
      const clientIp = request.headers.get("CF-Connecting-IP") ?? undefined;
      const deliver = relayUrl?.startsWith("https://") && secret
        ? async (message: { name: string; email: string; message: string }) => {
            const headers = new Headers({
              "Content-Type": "application/json",
              Authorization: `Bearer ${secret}`,
            });
            if (clientIp) headers.set("X-Contact-Client-IP", clientIp);

            const response = await fetch(relayUrl, {
              method: "POST",
              headers,
              body: JSON.stringify(message),
              redirect: "error",
              signal: AbortSignal.timeout(20000),
            });
            if (!response.ok || (await response.json()).sent !== true) {
              throw new Error("Contact relay did not accept the message");
            }
          }
        : undefined;

      return handleContact(request, { deliver, clientIp });
    }

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      const images = env.IMAGES;
      return handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: images && (async (body, { width, format, quality }) => {
          const result = await images.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        }),
      }, allowedWidths);
    }

    return handler.fetch(request, env, ctx);
  },
};

export default worker;
