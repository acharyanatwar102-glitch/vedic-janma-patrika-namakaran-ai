export const API = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") ?? "http://localhost:8000";
export async function api<T = any>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try { res = await fetch(API + path, { headers: { "Content-Type": "application/json" }, ...init }); }
  catch { throw new Error("Cannot reach the server. If it is a free-tier server it may be waking up; wait 30-60 seconds and retry."); }
  if (!res.ok) {
    let msg = `Server error (${res.status})`;
    try { const j = await res.json(); msg = typeof j.detail === "string" ? j.detail : JSON.stringify(j.detail); } catch {}
    throw new Error(msg);
  }
  return res.json();
}
export type Lang = "sa" | "bi" | "en";
