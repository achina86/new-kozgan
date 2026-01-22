import type { PersonSummary, ThreadSummary } from "@/lib/api";
import { ClientExperience } from "@/components/ClientExperience";
import { fetchServerFamilyTree, fetchServerThreadHighlights } from "@/lib/serverApi";

const ROOT_PERSON_ID = "5f42a9c0-29a2-494d-a76b-e6599a287b6d";

export default async function Page() {
  const [initialPersons, initialThreads] = await Promise.all([
    fetchServerFamilyTree(ROOT_PERSON_ID),
    fetchServerThreadHighlights()
  ]);

  return (
    <main className="content-shell">
      <ClientExperience initialPersons={initialPersons} initialThreads={initialThreads} />
    </main>
  );
}
