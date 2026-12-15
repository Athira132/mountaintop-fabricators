export interface CategoryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  label?: string;
}

export interface CategoryItem {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  href: string;
  summary: string;
  heroTitle: string;
  heroSubtitle: string;
  intro: string;
  capabilities: string[];
  applications: string[];
  heroImage: CategoryImage;
  images: CategoryImage[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const CATEGORIES: CategoryItem[] = [
  {
    slug: "precast-moulds",
    number: "01",
    title: "Precast Moulds",
    shortTitle: "Precast Moulds",
    href: "/categories/precast-moulds",
    summary:
      "Customised steel moulds engineered for repeatable dimensional accuracy across precast concrete elements.",
    heroTitle: "CUSTOMISED PRECAST MOULDS.",
    heroSubtitle:
      "Precision steel formwork designed for clean demoulding, structural rigidity, and consistent precast production.",
    intro:
      "MountainTop Fabricators manufactures customised precast moulds in Hosur tailored to project drawings and concrete casting workflows. Built from heavy-duty mild steel plates and stiffeners, each mould is fabricated for repeatable alignment and clean surface finish.",
    capabilities: [
      "Customised mould fabrication based on project requirements and structural drawings",
      "Precision-cut steel plates with reinforced stiffener ribs for dimensional stability",
      "Hinged, bolted, or modular side-wall assemblies for practical demoulding",
      "Fabricated to support repetitive precast yard casting cycles",
    ],
    applications: [
      "Precast boundary wall panels and posts",
      "Precast inspection and utility chambers",
      "Precast retaining wall segments",
      "Custom architectural and infrastructure precast elements",
    ],
    heroImage: {
      src: "/images/gallery/precast-boundary-wall-mould.webp",
      alt: "Precast boundary wall mould fabricated by MountainTop Fabricators",
      width: 1280,
      height: 720,
      label: "Precast Boundary Wall Mould",
    },
    images: [
      {
        src: "/images/gallery/precast-boundary-wall-mould.webp",
        alt: "Precast boundary wall mould fabrication",
        width: 1280,
        height: 720,
        label: "Precast Boundary Wall",
      },
      {
        src: "/images/gallery/precast-chamber-mould.webp",
        alt: "Precast chamber mould fabrication",
        width: 720,
        height: 1600,
        label: "Precast Chamber Mould",
      },
      {
        src: "/images/gallery/precast-retaining-wall-mould.webp",
        alt: "Precast retaining wall mould fabrication",
        width: 1152,
        height: 864,
        label: "Precast Retaining Wall",
      },
    ],
    seo: {
      title: "Precast Moulds | Precast Mould Manufacturers in Hosur",
      description:
        "Customised precast moulds manufactured in Hosur by MountainTop Fabricators, including precast boundary wall moulds, chamber moulds, and retaining wall moulds.",
      keywords: [
        "Precast mould manufacturers in Hosur",
        "Customised precast moulds",
        "Precast boundary wall moulds",
        "Precast chamber moulds",
        "Precast retaining wall moulds",
      ],
    },
  },
  {
    slug: "precast-casting-tables",
    number: "02",
    title: "Precast Casting Tables",
    shortTitle: "Casting Tables",
    href: "/categories/precast-casting-tables",
    summary:
      "Heavy-duty steel casting tables engineered for flat, rigid, and reliable precast panel production.",
    heroTitle: "PRECAST CASTING TABLES.",
    heroSubtitle:
      "Flatness-focused structural steel tables built for demanding precast concrete casting yards.",
    intro:
      "Our precast casting tables are fabricated to provide a stable, level casting surface for large-format precast concrete panels and custom elements. Designed with robust under-frame steel sections and precision-welded deck plates, they support reliable yard operations.",
    capabilities: [
      "Custom table lengths and widths tailored to plant layout and element sizes",
      "Reinforced structural steel under-frame for rigid deck support",
      "Smooth steel casting surface for clean concrete finish",
      "Integration-ready for side shutters and edge formwork",
    ],
    applications: [
      "Precast wall panel and slab production",
      "Modular precast building components",
      "Customised precast yard setups",
      "Multi-element batch casting workflows",
    ],
    heroImage: {
      src: "/images/gallery/precast-casting-table-primary.webp",
      alt: "Precast casting table fabricated by MountainTop Fabricators in Hosur",
      width: 950,
      height: 719,
      label: "Precast Casting Table",
    },
    images: [
      {
        src: "/images/gallery/precast-casting-table-primary.webp",
        alt: "Precast casting table steel structure",
        width: 950,
        height: 719,
        label: "Precast Casting Table",
      },
      {
        src: "/images/gallery/hero-precast-peb.webp",
        alt: "Precast casting tables and customised precast moulds inside PEB shed",
        width: 1600,
        height: 1200,
        label: "Casting Table & Mould Setup",
      },
    ],
    seo: {
      title: "Precast Casting Tables | Precast Casting Table Manufacturers",
      description:
        "Heavy-duty precast casting tables and customised manufacturing solutions by MountainTop Fabricators in Hosur, Tamil Nadu.",
      keywords: [
        "Precast casting table manufacturers",
        "Precast casting tables Hosur",
        "Customised precast moulds",
        "Industrial fabrication in Hosur",
      ],
    },
  },
  {
    slug: "bridge-girder-moulds",
    number: "03",
    title: "Bridge Girder Moulds",
    shortTitle: "Bridge Girder Moulds",
    href: "/categories/bridge-girder-moulds",
    summary:
      "Heavy steel formwork systems fabricated for infrastructure and bridge girder casting.",
    heroTitle: "BRIDGE GIRDER MOULDS.",
    heroSubtitle:
      "Heavy-scale steel shuttering and formwork built for infrastructure girder fabrication.",
    intro:
      "Bridge girder casting demands rigid steel formwork capable of maintaining profile alignment across long spans. MountainTop Fabricators builds heavy-duty bridge girder moulds with precision-fabricated side panels, bracing, and base assemblies.",
    capabilities: [
      "Heavy-duty steel plate and structural section fabrication",
      "Segmented mould assemblies for transport and site erection",
      "External bracing and stiffener frameworks for alignment",
      "Custom profile fabrication aligned with project specifications",
    ],
    applications: [
      "Precast bridge girder casting yards",
      "Highway and flyover infrastructure projects",
      "Heavy civil engineering formwork requirements",
    ],
    heroImage: {
      src: "/images/gallery/bridge-girder-mould-1.webp",
      alt: "Bridge girder mould steel formwork by MountainTop Fabricators",
      width: 1013,
      height: 756,
      label: "Bridge Girder Mould",
    },
    images: [
      {
        src: "/images/gallery/bridge-girder-mould-1.webp",
        alt: "Bridge girder mould fabrication",
        width: 1013,
        height: 756,
        label: "Bridge Girder Mould Assembly",
      },
      {
        src: "/images/gallery/bridge-girder-mould-2.webp",
        alt: "Large-scale bridge girder mould section",
        width: 720,
        height: 1600,
        label: "Girder Mould Structure",
      },
    ],
    seo: {
      title: "Bridge Girder Moulds | Bridge Girder Mould Manufacturers",
      description:
        "Heavy-duty bridge girder moulds fabricated in Hosur, Tamil Nadu by MountainTop Fabricators for infrastructure and civil precast yards.",
      keywords: [
        "Bridge girder mould manufacturers",
        "Bridge girder moulds Tamil Nadu",
        "Steel fabrication in Tamil Nadu",
        "Industrial fabrication in Hosur",
      ],
    },
  },
  {
    slug: "industrial-sheds",
    number: "04",
    title: "Industrial Sheds",
    shortTitle: "Industrial Sheds",
    href: "/categories/industrial-sheds",
    summary:
      "Structural steel industrial sheds and PEB shed fabrication for factories, warehouses, and casting yards.",
    heroTitle: "INDUSTRIAL & PEB SHEDS.",
    heroSubtitle:
      "Structural steel frameworks engineered for wide-span industrial operations and manufacturing facilities.",
    intro:
      "From factory bays to precast casting yards, MountainTop Fabricators fabricates and erects industrial sheds and pre-engineered building (PEB) steel structures. Every column, rafter, and truss assembly is fabricated with attention to alignment and weld integrity.",
    capabilities: [
      "Primary structural steel columns, rafters, and truss fabrication",
      "PEB shed steelwork tailored to operational bay layouts",
      "Purlin, bracing, and secondary structural framing",
      "End-to-end fabrication and site erection support",
    ],
    applications: [
      "Manufacturing plants and fabrication workshops",
      "Precast concrete casting yards",
      "Warehouses and industrial storage facilities",
      "Commercial and logistics bays",
    ],
    heroImage: {
      src: "/images/gallery/industrial-shed-primary.webp",
      alt: "Industrial shed and PEB steel structure fabricated by MountainTop Fabricators",
      width: 1079,
      height: 1440,
      label: "Industrial Shed Structure",
    },
    images: [
      {
        src: "/images/gallery/industrial-shed-primary.webp",
        alt: "Industrial shed structural steelwork",
        width: 1079,
        height: 1440,
        label: "Industrial Shed Steelwork",
      },
      {
        src: "/images/gallery/hero-precast-peb.webp",
        alt: "PEB shed housing precast casting tables and moulds",
        width: 1600,
        height: 1200,
        label: "PEB Shed Interior",
      },
    ],
    seo: {
      title: "Industrial Sheds | Industrial Shed & PEB Fabrication in Hosur",
      description:
        "Industrial shed fabrication and PEB shed solutions in Hosur, Tamil Nadu by MountainTop Fabricators.",
      keywords: [
        "Industrial shed fabrication in Hosur",
        "PEB shed fabrication",
        "Steel fabrication in Tamil Nadu",
        "Fabricators in Hosur",
      ],
    },
  },
  {
    slug: "ms-fabrication-works",
    number: "05",
    title: "MS Fabrication Works",
    shortTitle: "MS Fabrication",
    href: "/categories/ms-fabrication-works",
    summary:
      "Customised mild steel fabrication for structural assemblies, lifting beams, and industrial enclosures.",
    heroTitle: "MS FABRICATION WORKS.",
    heroSubtitle:
      "Customised mild steel engineering across structural components, site utilities, and industrial assemblies.",
    intro:
      "MountainTop Fabricators executes customised mild steel (MS) fabrication works for industrial clients in Hosur and across Tamil Nadu. From specialised lifting spider beams to portable site security cabins, we fabricate practical, durable steel solutions built to specification.",
    capabilities: [
      "Custom mild steel structural and plate fabrication",
      "Precision cutting, forming, welding, and surface finishing",
      "Fabrication of specialised handling beams and steel frames",
      "Customised industrial enclosures and portable site units",
    ],
    applications: [
      "Spider beams and industrial handling frames",
      "Portable security cabins and site offices",
      "Industrial platforms, frames, and support structures",
      "Bespoke mild steel assemblies per client drawings",
    ],
    heroImage: {
      src: "/images/gallery/ms-spider-beam.webp",
      alt: "Mild steel spider beam fabricated by MountainTop Fabricators",
      width: 1040,
      height: 780,
      label: "Spider Beam",
    },
    images: [
      {
        src: "/images/gallery/ms-spider-beam.webp",
        alt: "MS fabrication spider beam assembly",
        width: 1040,
        height: 780,
        label: "Spider Beam",
      },
      {
        src: "/images/gallery/ms-portable-security-cabin.webp",
        alt: "Portable security cabin fabricated in mild steel",
        width: 720,
        height: 1600,
        label: "Portable Security Cabin",
      },
    ],
    seo: {
      title: "MS Fabrication Works | MS Fabrication Works in Hosur",
      description:
        "Customised mild steel (MS) fabrication works in Hosur by MountainTop Fabricators, including spider beams, portable security cabins, and industrial steel assemblies.",
      keywords: [
        "MS fabrication works in Hosur",
        "Steel fabrication in Tamil Nadu",
        "Fabricators in Hosur",
        "Industrial fabrication in Hosur",
      ],
    },
  },
];

export function getCategoryBySlug(slug: string): CategoryItem | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
