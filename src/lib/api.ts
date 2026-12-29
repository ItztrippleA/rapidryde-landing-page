const apiBase = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");

export function hasApi() {
  return apiBase.length > 0;
}

/** Record an app download click on the landing page. Fire and forget. */
export function trackDownload(app: "driver" | "rider", platform: "android" | "ios") {
  if (!apiBase) return;
  void fetch(`${apiBase}/downloads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ app, platform }),
    keepalive: true,
  }).catch(() => undefined);
}

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  if (!apiBase) {
    throw new Error("API URL is not configured.");
  }
  const response = await fetch(`${apiBase}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  });
  const text = await response.text();
  let body: unknown = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = text;
  }
  if (!response.ok) {
    const message =
      body && typeof body === "object" && "message" in body
        ? Array.isArray((body as { message: unknown }).message)
          ? (body as { message: string[] }).message.join(", ")
          : String((body as { message: unknown }).message)
        : typeof body === "string" && body
          ? body
          : `Request failed (${response.status})`;
    throw new Error(message);
  }
  return body as T;
}
