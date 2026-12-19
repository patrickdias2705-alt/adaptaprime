// Planilha1, coluna B, tabela oficial Adapta Prime 2026. A coluna de preços é privada.
export const lines = {
  cm: "Cone Morse 11,5°",
  mp: "Mini Pilar · Multi Unit",
  he: "Hexágono externo · 4,1 / 3,3",
  hi: "Hexágono interno",
  sin: "SIN SW / Titanium Fix / Conexão",
  gm: "Grand Morse",
  bio: "Biomateriais",
};

export type CatalogOption = {
  row: number;
  line: keyof typeof lines;
  name: string;
};

export const optionsByProduct: Record<string, CatalogOption[]> = {
  "implantes-cm-he": [
    { row: 5, line: "cm", name: "Implante Cone Morse Avantt 11,5°" },
    { row: 48, line: "he", name: "Implante hexágono externo" },
  ],
  "mini-pilar-cm": [
    { row: 12, line: "cm", name: "Mini pilar cônico reto" },
    { row: 96, line: "sin", name: "Mini pilar reto" },
  ],
  "mini-pilar-he": [
    { row: 56, line: "he", name: "Mini pilar cônico reto" },
  ],
  "mini-pilar-angulado": [
    { row: 13, line: "cm", name: "Mini pilar cônico angulado 17°" },
    { row: 14, line: "cm", name: "Mini pilar cônico angulado 30°" },
    { row: 57, line: "he", name: "Mini pilar cônico angulado 17°" },
    { row: 58, line: "he", name: "Mini pilar cônico angulado 30°" },
    { row: 84, line: "hi", name: "Mini pilar HI angulado 17° ou 30°" },
    { row: 97, line: "sin", name: "Mini pilar angulado 17° ou 30°" },
    { row: 106, line: "gm", name: "Mini pilar angulado 17° ou 30°" },
  ],
  "mini-pilar-reto": [
    { row: 83, line: "hi", name: "Mini pilar HI reto" },
    { row: 105, line: "gm", name: "Mini pilar reto" },
  ],
  "cicatrizadores": [
    { row: 6, line: "cm", name: "Cicatrizador Cone Morse" },
    { row: 39, line: "mp", name: "Cicatrizador tampa de mini pilar" },
    { row: 49, line: "he", name: "Cicatrizador HE" },
    { row: 79, line: "hi", name: "Cicatrizador HI" },
    { row: 91, line: "sin", name: "Cicatrizador CM" },
    { row: 100, line: "gm", name: "Cicatrizador GM" },
  ],
  "analogos": [
    { row: 8, line: "cm", name: "Análogo Cone Morse" },
    { row: 17, line: "cm", name: "Análogo PC" },
    { row: 25, line: "cm", name: "Análogo de pilar universal" },
    { row: 29, line: "cm", name: "Análogo de munhão angulado" },
    { row: 37, line: "mp", name: "Análogo de mini pilar" },
    { row: 51, line: "he", name: "Análogo HE" },
    { row: 65, line: "he", name: "Análogo PC" },
    { row: 77, line: "hi", name: "Análogo HI" },
    { row: 92, line: "sin", name: "Análogo CM" },
    { row: 101, line: "gm", name: "Análogo GM" },
    { row: 108, line: "gm", name: "Análogo do pilar" },
  ],
  "transferentes": [
    { row: 9, line: "cm", name: "Transfer CM · moldeira aberta ou fechada" },
    { row: 16, line: "cm", name: "Transfer PC · moldeira aberta ou fechada" },
    { row: 24, line: "cm", name: "Transfer de pilar universal" },
    { row: 28, line: "cm", name: "Transfer de munhão angulado" },
    { row: 38, line: "mp", name: "Transfer de mini pilar · moldeira aberta ou fechada" },
    { row: 52, line: "he", name: "Transfer HE · moldeira aberta ou fechada" },
    { row: 64, line: "he", name: "Transfer PC antirrotacional · moldeira aberta" },
    { row: 78, line: "hi", name: "Transfer · moldeira aberta ou fechada" },
    { row: 93, line: "sin", name: "Transfer · moldeira aberta ou fechada" },
    { row: 102, line: "gm", name: "Transfer · moldeira aberta ou fechada" },
    { row: 109, line: "gm", name: "Transfer do pilar" },
  ],
  "ucla-titanio": [
    { row: 10, line: "cm", name: "UCLA CM provisória de titânio · rotacional ou antirrotacional, com parafuso" },
    { row: 20, line: "cm", name: "UCLA de titânio PC com parafuso" },
    { row: 40, line: "mp", name: "UCLA provisória de titânio para mini pilar com parafuso" },
    { row: 53, line: "he", name: "UCLA HE provisória de titânio · rotacional ou antirrotacional, com parafuso" },
    { row: 68, line: "he", name: "UCLA de titânio PC com parafuso" },
    { row: 80, line: "hi", name: "UCLA HI provisória de titânio · rotacional ou antirrotacional" },
    { row: 94, line: "sin", name: "UCLA CM provisória de titânio · rotacional ou antirrotacional, com parafuso" },
    { row: 103, line: "gm", name: "UCLA GM provisória de titânio · rotacional ou antirrotacional, com parafuso" },
  ],
  "ucla-crco": [
    { row: 11, line: "cm", name: "UCLA CM CrCo · rotacional ou antirrotacional, com parafuso" },
    { row: 21, line: "cm", name: "UCLA calcinável PC com base CrCo e parafuso" },
    { row: 42, line: "mp", name: "UCLA para mini pilar com base CrCo e parafuso" },
    { row: 54, line: "he", name: "UCLA HE com base CrCo · rotacional ou antirrotacional, com parafuso" },
    { row: 69, line: "he", name: "UCLA calcinável PC com base CrCo e parafuso" },
    { row: 81, line: "hi", name: "UCLA HI com base CrCo · rotacional ou antirrotacional, com parafuso" },
    { row: 95, line: "sin", name: "UCLA CM com base CrCo · rotacional ou antirrotacional, com parafuso" },
    { row: 104, line: "gm", name: "UCLA GM com base CrCo · rotacional ou antirrotacional, com parafuso" },
  ],
  "ucla-calcinavel": [
    { row: 19, line: "cm", name: "UCLA calcinável PC com parafuso" },
    { row: 41, line: "mp", name: "UCLA calcinável para mini pilar com parafuso" },
    { row: 55, line: "he", name: "UCLA HE calcinável · rotacional ou antirrotacional, com parafuso" },
    { row: 67, line: "he", name: "UCLA calcinável PC com parafuso" },
    { row: 82, line: "hi", name: "UCLA HI calcinável · rotacional ou antirrotacional, com parafuso" },
    { row: 110, line: "gm", name: "UCLA do pilar com parafuso" },
  ],
  "pilares": [
    { row: 15, line: "cm", name: "Pilar CM (GT)" },
    { row: 59, line: "he", name: "Pilar reto" },
    { row: 60, line: "he", name: "Pilar angulado 17°" },
    { row: 107, line: "gm", name: "Pilar GM parafusado" },
  ],
  "universal": [
    { row: 23, line: "cm", name: "Pilar universal Cone Morse" },
    { row: 113, line: "gm", name: "Pilar universal GM" },
    { row: 114, line: "gm", name: "Pilar universal GM angulado 17° ou 30°" },
  ],
  "munhoes": [
    { row: 27, line: "cm", name: "Munhão angulado 17° ou 30°" },
    { row: 61, line: "he", name: "Pilar definitivo (munhão reto) com parafuso" },
    { row: 62, line: "he", name: "Pilar definitivo angulado 15° com parafuso" },
    { row: 63, line: "he", name: "Pilar definitivo angulado 25° com parafuso" },
    { row: 85, line: "hi", name: "Pilar definitivo reto (munhão) com parafuso" },
    { row: 86, line: "hi", name: "Pilar definitivo angulado (munhão) 15° ou 25° com parafuso" },
    { row: 112, line: "gm", name: "Pilar definitivo reto (munhão) com parafuso" },
  ],
  "cilindros": [
    { row: 18, line: "cm", name: "Cilindro de proteção PC" },
    { row: 66, line: "he", name: "Cilindro de proteção PC" },
  ],
  "calcinavel": [
    { row: 26, line: "cm", name: "Cilindro calcinável de pilar universal" },
    { row: 30, line: "cm", name: "Cilindro calcinável de munhão angulado" },
  ],
  "parafusos": [
    { row: 22, line: "cm", name: "Parafuso de pilar cônico" },
    { row: 34, line: "cm", name: "Parafuso de fixação CM 11,5° · 1,8" },
    { row: 46, line: "mp", name: "Parafuso de fixação de mini pilar · 1,4" },
    { row: 70, line: "he", name: "Parafuso PC" },
    { row: 74, line: "he", name: "Parafuso de fixação HE" },
    { row: 89, line: "hi", name: "Parafuso de fixação HI" },
    { row: 98, line: "sin", name: "Parafuso de fixação CM" },
    { row: 111, line: "gm", name: "Parafuso do pilar (avulso)" },
    { row: 115, line: "gm", name: "Parafuso de fixação GM" },
  ],
  "cobertura": [
    { row: 7, line: "cm", name: "Parafuso de cobertura" },
    { row: 50, line: "he", name: "Parafuso de cobertura" },
  ],
  "oring": [
    { row: 31, line: "cm", name: "Overdenture O’Ring" },
    { row: 32, line: "cm", name: "Cápsula de O’Ring" },
    { row: 33, line: "cm", name: "Anel de retenção (par)" },
    { row: 71, line: "he", name: "Overdenture O’Ring HE" },
    { row: 72, line: "he", name: "Cápsula de O’Ring" },
    { row: 73, line: "he", name: "Anel de retenção (par)" },
    { row: 87, line: "hi", name: "Pilar O’Ring HI" },
    { row: 88, line: "hi", name: "Cápsula de O’Ring" },
  ],
  "pilar-solda": [
    { row: 43, line: "mp", name: "Pilar para solda" },
  ],
  "titanio": [
    { row: 44, line: "mp", name: "Barra de titânio 3,18 mm · 1 metro" },
    { row: 45, line: "mp", name: "Fio de titânio 0,80 mm · 1 metro" },
  ],
  "lumina": [
    { row: 117, line: "bio", name: "Lumina Bone · granulação média, osso" },
    { row: 118, line: "bio", name: "Lumina Coat · membrana" },
  ],
};

export function optionLabel(option: CatalogOption) {
  return `${option.name} — ${lines[option.line]}`;
}

export function searchTerms(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[’'´]/g, "").replace(/o[- ]ring/g, "oring").replace(/(\d)\.(\d)/g, "$1,$2")
    .split(/[^a-z0-9,]+/).map(term => term.replace(/,$/, "")).filter(Boolean);
}

export function matchesSearch(label: string, terms: string[]) {
  const text = searchTerms(label);
  return terms.every(term => text.some(word => /^[a-z]{1,2}$/.test(term) ? word === term : word.startsWith(term)));
}

export function matchingOptions(slug: string, line: string, terms: string[]) {
  const options = optionsByProduct[slug] ?? [];
  return options.filter(option => (!line || option.line === line) &&
    matchesSearch(`${optionLabel(option)} ${option.line} ${option.line === "sin" ? "CM" : ""}`, terms));
}
