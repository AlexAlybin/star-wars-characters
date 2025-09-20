"use client";

import { lazy, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { COLUMNS } from "@/app/constants";
import { Character, Planet } from "@/app/types";
import { formatDate } from "@/lib/formatDate";
import styles from "./CharactersList.module.css"
import { fetchCharactersData } from "@/lib/fetchCharacters";

const PlanetDetailsModal = lazy(() => import("../planetDetails/PlanetDetailsModal"));

export default function CharactersList() {
  const [query, setQuery] = useState<{ search: string; page: number; }>({ search: "", page: 1 });
  const [planet, setPlanet] = useState<Planet | null>(null);

  const { data, error, isLoading } = useQuery({
    queryKey: ["people", query.page, query.search],
    queryFn: () => fetchCharactersData(query.page, query.search),
  });

  if (error instanceof Error) return <p>Error: {error.message}</p>;
  if (!isLoading && (!data || data.results.length === 0)) return <p>No characters found</p>;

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

        {isLoading ? <p className={styles.loading}>Loading...</p>
          : <table className={styles.skillTable}>
            <thead>
              <tr>
                {COLUMNS.map((column) => (<th key={column}>{column}</th>))}
              </tr>
            </thead>
            <tbody>
              {data?.results.map((character: Character) => (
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
          </table>}

        <div className={styles.buttonContainer}>
          <button
            disabled={!data?.previous}
            onClick={() => setQuery((prev) => ({ ...prev, page: prev.page > 1 ? prev.page - 1 : 1 }))}
          >
            Previous
          </button>
          <span>
            Page {query.page} of {Math.ceil(data?.count ? data.count / 10 : 1)}
          </span>
          <button
            disabled={!data?.next}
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