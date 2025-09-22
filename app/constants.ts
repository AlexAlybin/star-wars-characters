import { Character } from "./types";

export const COLUMNS: { key: keyof Character, label: string }[] = [
    { key: "name", label: "Name" },
    { key: "height", label: "Height" },
    { key: "mass", label: "Mass" },
    { key: "created", label: "Created" },
    { key: "edited", label: "Edited" },
    { key: "homeworldName", label: "Planet Name" },
];