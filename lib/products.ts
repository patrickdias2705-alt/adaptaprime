export type ProductTechnicalGroup = {
  connection: string;
  configuration: string;
  heights?: string[];
  note?: string;
};

export type ProductTechnicalData = {
  summary: string;
  groups: ProductTechnicalGroup[];
};

export type Product = {
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  description: string;
  /** Imagem do fabricante para o feed e metadados. */
  image?: string;
  catalogImage: string;
  imageNote?: string;
  companionImage?: string;
  visualLabel?: string;
  model3d?: string;
  modelVariant?: "reto" | "angulado" | "limas";
  featured?: boolean;
  /** Connections/systems the site already states; shown as chips near the title. */
  compatibility?: string[];
  characteristics?: string[];
  applications?: string[];
  technicalData?: ProductTechnicalData;
};

export const featuredProducts: Product[] = [
  {
    name: "Mini Pilar CM (Cone Morse)",
    slug: "mini-pilar-cm",
    catalogImage: "/products/white/mini-pilar-cm.webp",
    compatibility: ["Cone Morse (CM)"],
    category: "Componentes protéticos",
    categorySlug: "componentes-proteticos",
    image: "/products/featured/mini-pilar-reto.webp",
    model3d: "/models/mini-pilar-reto-fast.glb",
    modelVariant: "reto",
    description:
      "Mini pilar reto para implantes Cone Morse (CM). Alturas de 0,8 a 5,5 mm.",
    technicalData: {
      summary: "Alturas gengivais de 0,8 a 5,5 mm",
      groups: [
        {
          connection: "CM",
          configuration: "Reto · plataforma protética Ø 4,8 mm",
          heights: ["0,8", "1,5", "2,5", "3,5", "4,5", "5,5"],
        },
      ],
    },
    featured: true,
  },
  {
    name: "Mini Pilar HE",
    slug: "mini-pilar-he",
    catalogImage: "/products/white/mini-pilar-he.webp",
    model3d: "/models/catalog/mini-pilar-he.glb",
    compatibility: ["Hexágono externo (HE)"],
    category: "Componentes protéticos",
    categorySlug: "componentes-proteticos",
    image: "/products/featured/mini-pilar-he-reto.webp",
    description:
      "Mini pilar reto para hexágono externo (HE). Plataformas de 3,3 e 4,1 mm.",
    technicalData: {
      summary: "Alturas organizadas por plataforma HE",
      groups: [
        {
          connection: "HE Ø 3,3",
          configuration: "Mini pilar cônico reto",
          heights: ["1", "2", "3"],
        },
        {
          connection: "HE SF Ø 4,1",
          configuration: "Mini pilar cônico reto",
          heights: ["1", "2", "3", "4", "5"],
        },
      ],
    },
    featured: true,
  },
  {
    name: "Mini Pilar Angulado",
    slug: "mini-pilar-angulado",
    catalogImage: "/products/white/mini-pilar-angulado.webp",
    compatibility: ["CM", "HE", "HI", "GM", "Straumann"],
    category: "Componentes protéticos",
    categorySlug: "componentes-proteticos",
    image: "/products/featured/mini-pilar-angulado-corrigido.webp",
    model3d: "/models/mini-pilar-angulado-fast.glb",
    modelVariant: "angulado",
    description:
      "Mini pilar angulado de 17° ou 30° para CM, HE, HI e GM. Consulte também as opções Straumann.",
    technicalData: {
      summary: "Altura combinada com conexão e angulação",
      groups: [
        {
          connection: "CM",
          configuration: "17° ou 30°",
          heights: ["1,5", "2,5", "3,5"],
        },
        {
          connection: "HE",
          configuration: "17° · Ø 3,3 / Ø 4,1",
          heights: ["2", "3", "4"],
        },
        {
          connection: "HE",
          configuration: "30° · Ø 3,3 / Ø 4,1",
          heights: ["3", "4"],
        },
        {
          connection: "GM",
          configuration: "17° ou 30°",
          heights: ["1,5", "2,5", "3,5"],
        },
        {
          connection: "Straumann",
          configuration: "Seleção por plataforma NC, RC, RB ou WB",
          note: "A altura muda conforme a família e o tipo de pilar. Informe a plataforma para receber a combinação correta.",
        },
      ],
    },
    featured: true,
  },
  {
    name: "Implantes CM e HE",
    slug: "implantes-cm-he",
    catalogImage: "/products/white/implantes-cm-he.webp",
    imageNote: "Imagem ilustrativa",
    compatibility: ["Cone Morse (CM)", "Hexágono externo (HE)"],
    category: "Implantodontia",
    categorySlug: "implantodontia",
    visualLabel: "Singular e Systhex",
    description:
      "Implantes Singular e Systhex. Consulte o Avantt Cone Morse 11,5° e as opções de hexágono externo.",
    characteristics: ["Marcas: Singular e Systhex", "Conexões CM e HE sob consulta", "Seleção orientada pelo planejamento"],
    applications: ["Planejamento implantodôntico", "Reabilitação sobre implantes"],
    featured: true,
  },
  {
    name: "T-Base CM 11,5° + Parafuso CM",
    slug: "t-base-cm-11-5-parafuso-cm",
    catalogImage: "/products/white/t-base.webp",
    model3d: "/models/catalog/t-base.glb",
    compatibility: ["Cone Morse (CM) 11,5°"],
    category: "Componentes protéticos",
    categorySlug: "componentes-proteticos",
    image: "/products/featured/t-base-cone-morse-11-5.png",
    companionImage: "/products/featured/parafuso-t-base-cone-morse.png",
    description:
      "T-Base Cone Morse 11,5° com parafuso. Confirme a plataforma e a compatibilidade com a equipe.",
    characteristics: ["Conexão cone morse (CM) 11,5°", "Parafuso para T-Base cone morse", "Compatibilidade sob consulta"],
    applications: ["Planejamento protético", "Reabilitação sobre implantes"],
    featured: true,
  },
  {
    name: "Limas Rotatórias",
    slug: "limas-rotatorias",
    catalogImage: "/products/white/limas-rotatorias.webp",
    category: "Endodontia",
    categorySlug: "endodontia",
    image: "/products/featured/limas-rotatorias.webp",
    model3d: "/models/limas-meshy-compatible.glb",
    modelVariant: "limas",
    description:
      "Limas para instrumentação endodôntica. Consulte as medidas disponíveis.",
    featured: true,
  },
  {
    name: "Kit Extrator de Parafuso",
    slug: "kit-extrator-de-parafuso",
    catalogImage: "/products/white/kit-extrator.webp",
    category: "Kits",
    categorySlug: "kits",
    image: "/products/white/kit-extrator.webp",
    description:
      "Kit para extração de parafusos. Consulte a equipe sobre os componentes e a compatibilidade.",
    featured: true,
  },
];

export const products: Product[] = [
  ...featuredProducts,
  {
    slug: "mini-pilar-reto",
    name: "Mini Pilar Reto HI e GM",
    description: "Modelos retos para hexágono interno e Grand Morse.",
    catalogImage: "/products/white/mini-pilar-reto.webp",
    model3d: "/models/catalog/mini-pilar-reto.glb",
    category: "Componentes protéticos",
    categorySlug: "componentes-proteticos",
    imageNote: "Imagem ilustrativa",
  },
  {
    slug: "cicatrizadores",
    name: "Cicatrizadores",
    description: "Modelos CM, HE, HI e GM, além da tampa para mini pilar.",
    catalogImage: "/products/white/cicatrizadores.webp",
    model3d: "/models/catalog/cicatrizadores.glb",
    category: "Implantodontia",
    categorySlug: "implantodontia",
    imageNote: "Imagem ilustrativa",
  },
  {
    slug: "analogos",
    name: "Análogos",
    description: "Para implantes, mini pilar, pilar cônico, universal e munhão angulado.",
    catalogImage: "/products/white/analogos.webp",
    model3d: "/models/catalog/analogos.glb",
    category: "Componentes protéticos",
    categorySlug: "componentes-proteticos",
    imageNote: "Imagem ilustrativa",
  },
  {
    slug: "transferentes",
    name: "Transferentes de moldagem",
    description: "Opções de moldeira aberta ou fechada, conforme a linha e o componente.",
    catalogImage: "/products/white/transferentes.webp",
    model3d: "/models/catalog/transferentes.glb",
    category: "Componentes protéticos",
    categorySlug: "componentes-proteticos",
    imageNote: "Imagem ilustrativa",
  },
  {
    slug: "ucla-titanio",
    name: "UCLA de Titânio",
    description: "Modelos provisórios e opções para pilar cônico e mini pilar.",
    catalogImage: "/products/white/ucla-titanio.webp",
    model3d: "/models/catalog/ucla-titanio.glb",
    category: "Componentes protéticos",
    categorySlug: "componentes-proteticos",
    imageNote: "Imagem ilustrativa",
  },
  {
    slug: "ucla-crco",
    name: "UCLA com Base CrCo",
    description: "Opções para implante, pilar cônico e mini pilar, com parafuso.",
    catalogImage: "/products/white/ucla-crco.webp",
    model3d: "/models/catalog/ucla-crco.glb",
    category: "Componentes protéticos",
    categorySlug: "componentes-proteticos",
    imageNote: "Imagem ilustrativa",
  },
  {
    slug: "ucla-calcinavel",
    name: "UCLA Calcinável e de Pilar",
    description: "Calcináveis para PC, mini pilar, HE e HI. Consulte também a UCLA do pilar GM.",
    catalogImage: "/ofertas/ucla.webp",
    model3d: "/models/catalog/ucla.glb",
    category: "Componentes protéticos",
    categorySlug: "componentes-proteticos",
    imageNote: "Imagem ilustrativa",
  },
  {
    slug: "pilares",
    name: "Pilares Protéticos",
    description: "Pilar CM (GT), reto ou angulado HE e pilar parafusado GM.",
    catalogImage: "/products/white/pilares.webp",
    model3d: "/models/catalog/pilares.glb",
    category: "Componentes protéticos",
    categorySlug: "componentes-proteticos",
    imageNote: "Imagem ilustrativa",
  },
  {
    slug: "universal",
    name: "Pilar Universal",
    description: "Modelos Cone Morse e Grand Morse, incluindo GM angulado de 17° ou 30°.",
    catalogImage: "/products/white/universal.webp",
    model3d: "/models/catalog/universal.glb",
    category: "Componentes protéticos",
    categorySlug: "componentes-proteticos",
    imageNote: "Imagem ilustrativa",
  },
  {
    slug: "munhoes",
    name: "Munhões Retos e Angulados",
    description: "Pilares definitivos e munhões para CM, HE, HI e GM.",
    catalogImage: "/products/white/munhoes.webp",
    model3d: "/models/catalog/munhoes.glb",
    category: "Componentes protéticos",
    categorySlug: "componentes-proteticos",
    imageNote: "Imagem ilustrativa",
  },
  {
    slug: "cilindros",
    name: "Cilindros de Proteção",
    description: "Proteção para pilar cônico nas linhas CM 11,5° e HE.",
    catalogImage: "/products/white/cilindros.webp",
    model3d: "/models/catalog/cilindros.glb",
    category: "Componentes protéticos",
    categorySlug: "componentes-proteticos",
    imageNote: "Imagem ilustrativa",
  },
  {
    slug: "calcinavel",
    name: "Cilindros Calcináveis",
    description: "Opções para pilar universal ou munhão angulado da linha CM 11,5°.",
    catalogImage: "/products/white/calcinavel.webp",
    model3d: "/models/catalog/calcinavel.glb",
    category: "Componentes protéticos",
    categorySlug: "componentes-proteticos",
    imageNote: "Imagem ilustrativa",
  },
  {
    slug: "parafusos",
    name: "Parafusos de Fixação",
    description: "Parafusos para implantes, mini pilar e pilares protéticos.",
    catalogImage: "/products/white/parafusos.webp",
    model3d: "/models/catalog/parafusos.glb",
    category: "Componentes protéticos",
    categorySlug: "componentes-proteticos",
    imageNote: "Imagem ilustrativa",
  },
  {
    slug: "cobertura",
    name: "Parafusos de Cobertura",
    description: "Modelos para Cone Morse 11,5° e hexágono externo.",
    catalogImage: "/products/white/cobertura.webp",
    model3d: "/models/catalog/cobertura.glb",
    category: "Implantodontia",
    categorySlug: "implantodontia",
    imageNote: "Imagem ilustrativa",
  },
  {
    slug: "oring",
    name: "O’Ring e Retenção",
    description: "Pilares para overdenture, cápsulas e pares de anéis de retenção.",
    catalogImage: "/products/white/oring.webp",
    model3d: "/models/catalog/oring.glb",
    category: "Componentes protéticos",
    categorySlug: "componentes-proteticos",
    imageNote: "Imagem ilustrativa",
  },
  {
    slug: "pilar-solda",
    name: "Pilar para Solda",
    description: "Componente da linha Mini Pilar Multi Unit.",
    catalogImage: "/ofertas/pilar-solda.webp",
    model3d: "/models/catalog/pilar-solda.glb",
    category: "Componentes protéticos",
    categorySlug: "componentes-proteticos",
    imageNote: "Imagem ilustrativa",
  },
  {
    slug: "titanio",
    name: "Barra e Fio de Titânio",
    description: "Barra de 3,18 mm ou fio de 0,80 mm, ambos com 1 metro.",
    catalogImage: "/products/white/titanio.webp",
    model3d: "/models/catalog/titanio.glb",
    category: "Componentes protéticos",
    categorySlug: "componentes-proteticos",
    imageNote: "Imagem ilustrativa",
  },
  {
    slug: "lumina",
    name: "Lumina Bone e Lumina Coat",
    description: "Enxerto ósseo de granulação média ou membrana. Consulte as apresentações.",
    catalogImage: "/ofertas/lumina.webp",
    category: "Biomateriais",
    categorySlug: "biomateriais",
    imageNote: "Imagem ilustrativa",
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function quoteInterest(product: Pick<Product, "name" | "technicalData">, group?: ProductTechnicalGroup, height?: string) {
  if (!group) return product.name;
  const groups = product.technicalData?.groups ?? [];
  // Skip what the product name already says; keep configuration only when two rows share a connection (HE 17° vs 30°).
  const showConnection = !(groups.length === 1 && product.name.includes(group.connection));
  const ambiguous = groups.filter((item) => item.connection === group.connection).length > 1;
  const connection = showConnection ? [group.connection, ambiguous ? group.configuration : null].filter(Boolean).join(" ") : null;
  const details = [connection, height ? `altura ${height} mm` : null].filter(Boolean);
  return details.length ? `${product.name} (${details.join(", ")})` : product.name;
}
