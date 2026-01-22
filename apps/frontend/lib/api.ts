export type PersonSummary = {
  id: string;
  publicId: string;
  firstName: string;
  lastName: string;
  fatherId: string | null;
  sex: "M" | "F";
  birthYear: number;
  aboutShort: string | null;
  tags: string[];
};

export type ThreadSummary = {
  id: string;
  title: string;
  category: string;
  createdBy: string;
  createdAt: string;
};

export type SearchResult = {
  person: PersonSummary;
  relationLevel?: string;
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000";

async function safeFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) {
    throw new Error("Не удалось получить данные");
  }
  return res.json();
}

export async function fetchFamilyTree(rootId: string) {
  return safeFetch<PersonSummary[]>(`/persons/${rootId}/children`);
}

export async function searchPeople(q: string) {
  return safeFetch<PersonSummary[]>(`/persons/search?q=${encodeURIComponent(q)}`);
}

export async function fetchThreadHighlights() {
  return safeFetch<ThreadSummary[]>(`/forum/threads?limit=5`);
}
