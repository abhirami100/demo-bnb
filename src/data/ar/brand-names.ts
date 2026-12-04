/**
 * Arabic spellings of the brand names, used wherever a brand is named in Arabic copy
 * (headings, cards, pills, sentences). Logos and product photos still show the brands as printed.
 * Longer names come first so "Camlin Kokuyo" wins over "Camlin".
 */
export const BRAND_NAMES_AR: [latin: string, arabic: string][] = [
  ["Colokit by Flexoffice", "كولوكيت من فليكس أوفيس"],
  ["Camlin Kokuyo", "كاملين كوكويو"],
  ["Smart Kids", "سمارت كيدز"],
  ["Smartkids", "سمارت كيدز"],
  ["Flex Office", "فليكس أوفيس"],
  ["FlexOffice", "فليكس أوفيس"],
  ["Flexoffice", "فليكس أوفيس"],
  ["Double A", "دبل إيه"],
  ["Thien Long", "ثين لونغ"],
  ["boardEx", "بورد إكس"],
  ["boardEX", "بورد إكس"],
  ["Kangaro", "كانجارو"],
  ["Pelikan", "بيليكان"],
  ["Hamelin", "هاملين"],
  ["Colokit", "كولوكيت"],
  ["Bizner", "بيزنر"],
  ["Camlin", "كاملين"],
  ["Montex", "مونتكس"],
  ["Kokuyo", "كوكويو"],
  ["Camel", "كاميل"],
  ["Cello", "سيلو"],
  ["DBNB", "دي بي إن بي"],
  ["Deli", "ديلي"],
  ["BnB", "بي إن بي"],
  ["BNB", "بي إن بي"],
];

const MAP = new Map(BRAND_NAMES_AR);

/** Arabic name for a brand (falls back to the name as printed). */
export const brandNameAr = (name: string) => MAP.get(name) ?? name;
