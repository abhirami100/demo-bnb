import { en, type Dict } from "./dictionaries/en";
import { ar } from "./dictionaries/ar";
import type { Locale } from "./config";

export * from "./config";
export type { Dict };

const DICTS: Record<Locale, Dict> = { en, ar };

export const getDict = (locale: Locale): Dict => DICTS[locale];
