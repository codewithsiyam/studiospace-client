export interface ApiMeta {
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
  [key: string]: unknown;
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public code?: string,
    public fieldErrors?: { field: string; message: string }[],
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type Query = Record<string, string | number | boolean | undefined | null | string[]>;

export function toQueryString(query?: Query) {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(query ?? {})) {
    if (v === undefined || v === null || v === "") continue;
    params.set(k, Array.isArray(v) ? v.join(",") : String(v));
  }
  const s = params.toString();
  return s ? `?${s}` : "";
}

async function parse<T>(res: Response): Promise<{ data: T; meta?: ApiMeta }> {
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.success) {
    throw new ApiError(res.status, json?.message ?? "Something went wrong. Please try again.", json?.code, json?.errors);
  }
  return { data: json.data as T, meta: json.meta };
}

/** Browser calls go to /api/* on this origin (proxied to Express), so the HTTPOnly session cookie is sent automatically. */
export async function apiFetch<T>(path: string, options: { method?: string; body?: unknown; query?: Query } = {}) {
  try {
    const res = await fetch(`/api${path}${toQueryString(options.query)}`, {
      method: options.method ?? "GET",
      credentials: "include",
      headers: options.body !== undefined ? { "Content-Type": "application/json" } : undefined,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });
    return await parse<T>(res);
  } catch (err) {
    if (err instanceof ApiError) throw err;
    throw new ApiError(0, "Could not reach the server. Check your connection and try again.", "NETWORK_ERROR");
  }
}

// 127.0.0.1 (not "localhost") avoids IPv4/IPv6 lookup mismatches on some machines.
export const SERVER_API = (process.env.API_URL ?? "http://127.0.0.1:5000").replace(/\/+$/, "");

/** For Server Components: public endpoints only (no cookies are forwarded). */
export async function serverFetch<T>(path: string, query?: Query) {
  try {
    const res = await fetch(`${SERVER_API}/api${path}${toQueryString(query)}`, { cache: "no-store", signal: AbortSignal.timeout(10_000) });
    return await parse<T>(res);
  } catch (err) {
    if (process.env.NODE_ENV !== "production") console.error(`[serverFetch] ${SERVER_API}/api${path} failed:`, err instanceof Error ? err.message : err);
    if (err instanceof ApiError) throw err;
    throw new ApiError(0, `The StudioSpace API is not reachable at ${SERVER_API}.`, "NETWORK_ERROR");
  }
}

/** Upload with real progress (fetch cannot report upload progress). */
export function uploadImage(file: File, onProgress?: (percent: number) => void): Promise<string> {
  return new Promise((resolve, reject) => {
    const form = new FormData();
    form.append("image", file);
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/uploads/image");
    xhr.withCredentials = true;
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress?.(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onerror = () => reject(new ApiError(0, "Upload failed. Check your connection.", "NETWORK_ERROR"));
    xhr.onload = () => {
      let json: { success?: boolean; data?: { url?: string }; message?: string; code?: string } | null = null;
      try {
        json = JSON.parse(xhr.responseText);
      } catch {
        json = null;
      }
      if (xhr.status >= 200 && xhr.status < 300 && json?.success && json.data?.url) return resolve(json.data.url);
      reject(new ApiError(xhr.status, json?.message ?? "Upload failed. Please try again.", json?.code));
    };
    xhr.send(form);
  });
}
