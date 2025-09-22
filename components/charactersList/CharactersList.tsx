"use client";

import { lazy, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { COLUMNS } from "@/app/constants";
import { Character, Planet, SortConfig } from "@/app/types";
import { formatDate } from "@/lib/formatDate";
import styles from "./CharactersList.module.css"
import { fetchCharactersData } from "@/lib/fetchCharacters";
import { normalizeValue } from "@/lib/normaliseValue";

const PlanetDetailsModal = lazy(() => import("../planetDetails/PlanetDetailsModal"));

const PAGE_SIZE = 10;

export default function CharactersList() {
  const [query, setQuery] = useState<{ search: string; page: number; }>({ search: "", page: 1 });
  const [planet, setPlanet] = useState<Planet | null>(null);
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);

  const { data: allCharacters, error, isLoading } = useQuery({
    queryKey: ["allCharacters"],
    queryFn: fetchCharactersData,
    staleTime: 1000 * 60 * 5,
  })

  const filtered = useMemo(() => {
    if (!allCharacters) return [];
    return allCharacters.filter((c) =>
      c.name.toLowerCase().includes(query.search.toLowerCase())
    );
  }, [allCharacters, query.search]);

  const sorted = useMemo(() => {
    if (!sortConfig) return filtered;

    return [...filtered].sort((a, b) => {
      const aValue = normalizeValue(a[sortConfig.key]);
      const bValue = normalizeValue(b[sortConfig.key]);

      if (typeof aValue === "number" && typeof bValue === "number") {
        return sortConfig.direction === "asc" ? aValue - bValue : bValue - aValue;
      }

      if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;

      return 0;
    });
  }, [filtered, sortConfig]);

  const paginated = useMemo(() => {
    const start = (query.page - 1) * PAGE_SIZE;
    return sorted.slice(start, start + PAGE_SIZE);
  }, [sorted, query.page]);

  if (isLoading) return <p className={styles.loading}>Loading...</p>;
  if (error instanceof Error) return <p>Error: {error.message}</p>;
  if (!isLoading && (!allCharacters || allCharacters.length === 0)) return <p>No characters found</p>;

  return (
    <>
      <div>
        <input
          type="text"
          placeholder="Search by name"
          value={query.search}
          onChange={(e) => {
            setQuery({ ...query, search: e.target.value, page: 1 });
          }}
          className={styles.input}
        />

        <table className={styles.skillTable}>
          <thead>
            <tr>
              {COLUMNS.map(({ key, label }) =>
              (<th key={key}>
                <span className={styles.sortIndicator} onClick={() => {
                  setSortConfig((prev) => {
                    if (!prev || prev.key !== key) {
                      return { key, direction: "asc" };
                    }
                    if (prev.direction === "desc") return null;
                    return { key, direction: prev.direction === "asc" ? "desc" : "asc" };
                  });

                  setQuery((prev) => ({ ...prev, page: 1 }));
                }}>
                  {(!sortConfig || sortConfig?.key !== key) && "▲▼"}
                  {sortConfig?.key === key ? (sortConfig.direction === "asc" ? "▲" : "▼") : null}
                </span>
                {label}
              </th>))}
            </tr>
          </thead>
          <tbody>
            {paginated.map((character: Character) => (
              <tr key={character.name}>
                <td>{character.name}</td>
                <td>{character.height}</td>
                <td>{character.mass}</td>
                <td>{formatDate(character.created)}</td>
                <td>{formatDate(character.edited)}</td>
                <td className={styles.planetCell} onClick={() => setPlanet(character.planet)}>{character.planet.name}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className={styles.buttonContainer}>
          <button
            disabled={query.page === 1}
            onClick={() => setQuery((prev) => ({ ...prev, page: prev.page > 1 ? prev.page - 1 : 1 }))}
          >
            Previous
          </button>
          <span>
            Page {query.page} of {Math.ceil(sorted.length ? sorted.length / PAGE_SIZE : 1)}
          </span>
          <button
            disabled={query.page === Math.ceil(sorted.length / PAGE_SIZE)}
            onClick={() => setQuery((prev) => ({ ...prev, page: prev.page + 1 }))}
          >
            Next
          </button>
        </div>
      </div>

      <PlanetDetailsModal planet={planet} onClose={() => setPlanet(null)} />
    </>
  );
}