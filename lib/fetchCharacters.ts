import { Character, CharactersResponse, Planet, SortConfig } from "@/app/types";

const BASE_URL = "https://swapi.dev/api/people/";

export const fetchCharactersData = async (): Promise<Character[]> => {
    let allCharacters: Character[] = [];
    let url: string | null = BASE_URL;

    while (url) {
        const res: Response = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch characters");
        const data: CharactersResponse = await res.json();
        allCharacters = [...allCharacters, ...data.results];
        url = data.next;
    }

    const homeworldUrls: string[] = Array.from(
        new Set(allCharacters.map((c: Character) => c.homeworld).filter(Boolean))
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

    return allCharacters.map((character: Character) => ({
        ...character,
        homeworldName: homeworldMap[character.homeworld]?.name ?? "Unknown",
        planet: homeworldMap[character.homeworld] ?? null,
    }));
}