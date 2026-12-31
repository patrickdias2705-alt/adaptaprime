export type ProductView = {
  src: string;
  label: string;
  zoom?: number;
  focus?: string;
};

const details: Record<string, [string, string]> = {
  "implantes-cm-he": ["Detalhe das roscas", "50% 30%"],
  "mini-pilar-angulado": ["Detalhe da angulação", "48% 7%"],
  "limas-rotatorias": ["Detalhe das limas", "53% 22%"],
  "kit-extrator": ["Detalhe dos componentes", "50% 96%"],
};

export function productViews(src: string): ProductView[] {
  const file = src.split("/").pop()?.replace(/\.webp$/, "") ?? "";
  const id = file === "mini-pilar" ? "mini-pilar-cm" : file;
  const cover = { src, label: "Visão geral" };
  if (id === "lumina") {
    return [cover,
      { src, label: "Lumina Bone", zoom: 1.48, focus: "99% 0%" },
      { src, label: "Lumina Coat", zoom: 1.75, focus: "0% 88%" },
    ];
  }
  const prefix = "/products/gallery/" + id;
  const detail = details[id];
  return [cover,
    { src: prefix + ".webp", label: detail ? "Em perspectiva" : "Vista superior" },
    detail ? { src, label: detail[0], focus: detail[1], zoom: id === "kit-extrator" ? 1.36 : 1.82 }
      : { src: prefix + "-base.webp", label: "Vista inferior" },
  ];
}
