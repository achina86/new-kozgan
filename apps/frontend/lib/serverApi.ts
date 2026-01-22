import type { PersonSummary, ThreadSummary } from "@/lib/api";

const SERVER_API_BASE =
  (process.env.BACKEND_INTERNAL_URL ?? "http://backend:4000/api").replace(/\/+$/, "");

async function safeFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${SERVER_API_BASE}${path}`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Не удалось получить данные на сервере");
  }
  return res.json();
}

export async function fetchServerFamilyTree(rootId: string): Promise<PersonSummary[]> {
  return safeFetch<PersonSummary[]>(`/persons/${rootId}/children`);
}

export async function fetchServerThreadHighlights(): Promise<ThreadSummary[]> {
  return safeFetch<ThreadSummary[]>(`/forum/threads?limit=5`);
}
