"use client";

import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { useCallback, useEffect, useMemo, useState } from "react";

import type { PersonSummary, ThreadSummary } from "@/lib/api";
import { fetchFamilyTree, fetchThreadHighlights, searchPeople } from "@/lib/api";
import { FamilyTree } from "@/components/tree/FamilyTree";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const ROOT_PERSON_ID = "5f42a9c0-29a2-494d-a76b-e6599a287b6d";
const FILTER_TAGS = ["devops", "врач", "военный", "архив", "талант"];

type ClientExperienceProps = {
  initialPersons: PersonSummary[];
  initialThreads: ThreadSummary[];
};

export function ClientExperience({ initialPersons, initialThreads }: ClientExperienceProps) {
  const [persons, setPersons] = useState(initialPersons);
  const [threads, setThreads] = useState(initialThreads);
  const [selectedPerson, setSelectedPerson] = useState<PersonSummary | null>(() =>
    initialPersons.find((person) => person.id === ROOT_PERSON_ID) ?? null
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<PersonSummary[]>([]);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const loadFamily = useCallback(async () => {
    try {
      const data = await fetchFamilyTree(ROOT_PERSON_ID);
      setPersons(data);
      setSelectedPerson((current) =>
        current ?? data.find((person) => person.id === ROOT_PERSON_ID) ?? null
      );
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
    loadFamily();
    fetchThreadHighlights()
      .then((items) => setThreads(items))
      .catch(console.error);
  }, [loadFamily]);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setSearchResults([]);
      return;
    }
    const timer = setTimeout(() => {
      searchPeople(searchTerm)
        .then(setSearchResults)
        .catch(() => setSearchResults([]));
    }, 250);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const resultsFiltered = useMemo(() => {
    if (activeFilters.length === 0) {
      return searchResults;
    }
    return searchResults.filter((person) =>
      person.tags.some((tag) => activeFilters.includes(tag))
    );
  }, [activeFilters, searchResults]);

  const handleFilterToggle = (tag: string) => {
    setActiveFilters((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const handleSelectResult = (person: PersonSummary) => {
    setSelectedPerson(person);
  };

  return (
    <>
      <section className="space-y-3">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Kozgan.kz</p>
        <h1 className="text-4xl font-bold leading-tight text-white">
          Соцсеть и генеалогическое дерево в одном месте
        </h1>
        <p className="text-lg text-slate-300">
          Просматривай родственные ветки по отцовской линии, ищи специалистов и
          общайся по интересам.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[350px_1fr]">
        <div className="space-y-6">
          <Card>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Поиск родных</h2>
              <span className="text-xs uppercase tracking-[0.2em] text-slate-500">MVP</span>
            </div>
            <div className="mt-4 space-y-3">
              <div className="relative">
                <MagnifyingGlassIcon className="h-5 w-5 text-slate-500" />
                <input
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Имя, тег или профессия"
                  className="w-full rounded-full border border-slate-800 bg-slate-950/60 px-12 py-3 text-sm text-white placeholder:text-slate-500 focus:border-brand focus:outline-none"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {FILTER_TAGS.map((tag) => (
                  <Button
                    key={tag}
                    variant={activeFilters.includes(tag) ? "solid" : "ghost"}
                    onClick={() => handleFilterToggle(tag)}
                  >
                    {tag}
                  </Button>
                ))}
              </div>
              <div className="space-y-3">
                {resultsFiltered.slice(0, 3).map((person) => (
                  <Button
                    variant="ghost"
                    key={person.id}
                    onClick={() => handleSelectResult(person)}
                    className="justify-between"
                  >
                    <span>
                      {person.firstName} {person.lastName}
                    </span>
                    <span className="text-xs text-slate-400">{person.birthYear}</span>
                  </Button>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold">Последние темы форума</h2>
            <div className="mt-4 space-y-3">
              {threads.map((thread) => (
                <div key={thread.id} className="rounded-xl border border-slate-800/70 bg-slate-900/60 p-4">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{thread.category}</p>
                  <p className="text-base font-semibold text-white">{thread.title}</p>
                  <p className="text-xs text-slate-400">
                    {thread.createdBy} · {new Date(thread.createdAt).toLocaleDateString("ru-RU")}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Родовое дерево</h2>
              <span className="text-xs text-slate-500">уровень вложенности 14+</span>
            </div>
            <FamilyTree persons={persons} rootId={ROOT_PERSON_ID} onSelect={setSelectedPerson} />
          </Card>

          <Card>
            <h2 className="text-lg font-semibold">Детали узла</h2>
            {selectedPerson ? (
              <div className="space-y-3">
                <p className="text-xl font-bold">{`${selectedPerson.firstName} ${selectedPerson.lastName}`}</p>
                <p className="text-sm text-slate-400">
                  {selectedPerson.sex === "M" ? "Сыновняя ветка" : "Интерес в роде"}
                </p>
                <p className="text-sm text-slate-300">{selectedPerson.aboutShort}</p>
                <div className="flex gap-2">
                  {selectedPerson.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-800/80 px-3 py-1 text-xs text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">Уровень родства:</span>
                  <span className="text-lg font-semibold text-brand">{selectedPerson.tags[0] ?? "неизвестно"}</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="solid">Центрировать на узле</Button>
                  <Button variant="ghost">Открыть профиль</Button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-500">Выберите узел, чтобы видеть детали</p>
            )}
          </Card>
        </div>
      </section>
    </>
  );
}
