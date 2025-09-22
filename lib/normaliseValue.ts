export const normalizeValue = (value: unknown): string | number => {
    if (value === null || value === undefined) return "";

    const num = Number(value);
    if (!isNaN(num)) {
        return num;
    }

    const date = Date.parse(value as string);
    if (!isNaN(date)) {
        return date;
    }

    return String(value).toLowerCase();
}