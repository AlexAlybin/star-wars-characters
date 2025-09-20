import { Character, CharactersResponse, Planet } from "@/app/types";

const BASE_URL = "https://swapi.dev/api/people/";

export async function fetchCharactersData(page: number, search?: string): Promise<CharactersResponse> {
    const res = await fetch(`${BASE_URL}?page=${page}${search ? `&search=${search}` : ""}`);
    if (!res.ok) throw new Error("Failed to fetch characters");
    const data = await res.json();

    const homeworldUrls: string[] = Array.from(
        new Set(data.results.map((c: Character) => c.homeworld).filter(Boolean))
    );

    const homeworlds: Planet[] = await Promise.all(
        homeworldUrls.map(async (url) => {
            const homeworldRes = await fetch(url);
            if (!homeworldRes.ok) throw new Error(`Failed to fetch homeworld by url: ${url}`);
            const homeworldData = await homeworldRes.json();
            return { url, ...homeworldData };
        })
    );

    const homeworldMap: Record<string, Planet> = {};

    homeworlds.forEach((h) => {
        homeworldMap[h.url] = h;
    });

    const formattedResults: Character[] = data.results.map((character: Character) => ({
        ...character,
        planet: homeworldMap[character.homeworld] || null,
    }));


    return { ...data, results: formattedResults };
}