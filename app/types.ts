export type Character = {
    name: string;
    height: string;
    mass: string;
    planet: Planet;
    homeworld: string;
    homeworldName: string;
    created: string;
    edited: string;
};
export type Planet = {
    url: string;
    name: string;
    diameter: string;
    climate: string;
    population: string;
}

export type CharactersResponse = {
    count: number;
    next: string | null;
    previous: string | null;
    results: Character[];
}

export type SortConfig = {
    key: keyof Character;
    direction: "asc" | "desc";
} | null;