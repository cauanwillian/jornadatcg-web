/** Display the print language without changing the product's registered language. */
export function languageAbbreviation(language: {
  name: string;
  code?: string;
}): string {
  const code = language.code
    ?.replace(/^TEST-/i, "")
    .split(/[-_]/)[0]
    .toUpperCase();
  const name = language.name
    .replace(/^\[TESTE\]\s*/i, "")
    .trim()
    .toLowerCase();
  const aliases: Record<string, string> = {
    ja: "JP",
    jp: "JP",
    jpn: "JP",
    japonês: "JP",
    japones: "JP",
    japanese: "JP",
    pt: "PT",
    português: "PT",
    portugues: "PT",
    portuguese: "PT",
    en: "EN",
    inglês: "EN",
    ingles: "EN",
    english: "EN",
    es: "ES",
    espanhol: "ES",
    spanish: "ES",
    fr: "FR",
    francês: "FR",
    frances: "FR",
    french: "FR",
    de: "DE",
    alemão: "DE",
    alemao: "DE",
    german: "DE",
    it: "IT",
    italiano: "IT",
    italian: "IT",
    ko: "KR",
    kr: "KR",
    coreano: "KR",
    korean: "KR",
    zh: "ZH",
    chinês: "ZH",
    chines: "ZH",
    chinese: "ZH",
  };
  return (
    (code && aliases[code.toLowerCase()]) ||
    aliases[name] ||
    code ||
    language.name
  );
}
