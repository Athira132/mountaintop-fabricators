export interface CategoryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  label?: string;
}

export interface CategoryItem {
  slug: string;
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
  };
}

export const CATEGORIES: CategoryItem[] = [
  {
    slug: "precast-moulds",
    title: "Precast Moulds",
    shortTitle: "Precast Moulds",
    href: "/categories/precast-moulds",
    summary:
      "Customised steel moulds engineered for repeatable dimensional accuracy across precast concrete elements.",
    heroTitle: "Customised Precast Moulds",
    heroSubtitle:
      "Precision steel formwork from precast mould manufacturers in Hosur, built for clean demoulding and consistent precast concrete production.",
    intro:
      "As dedicated precast mould manufacturers in Hosur, MountainTop Fabricators builds customised steel moulds for precast concrete plants across Tamil Nadu and South India. From precast boundary wall moulds and compound wall moulds to chamber moulds, retaining wall moulds, box culvert moulds, and rubber mould making for wall panels, every mould is fabricated to project drawings.",
    capabilities: [
      "Customised steel moulds fabricated to project drawings and concrete casting workflows",
      "Precision-cut mild steel plates with reinforced stiffener ribs for dimensional stability",
      "Box culvert mould fabrication, precast chamber moulds, and precast wall panel moulds",
      "Rubber mould making for decorative wall panels and architectural precast elements",
    ],
    applications: [
      "Precast boundary wall moulds and precast compound wall moulds",
      "Precast chamber moulds and box culvert moulds",
      "Precast retaining wall moulds",
      "Decorative precast wall panel and jali moulds",
    ],
    heroImage: {
      src: "/images/gallery/precast-boundary-wall-mould.webp",
      alt: "Precast boundary wall mould fabricated by MountainTop Fabricators in Hosur",
      width: 1280,
      height: 720,
      label: "Precast Boundary Wall Mould",
    },
    images: [
      {
        src: "/images/gallery/precast-boundary-wall-mould.webp",
        alt: "Precast boundary wall and compound wall mould fabrication",
        width: 1280,
        height: 720,
        label: "Precast Boundary Wall",
      },
      {
        src: "/images/gallery/precast-chamber-mould.webp",
        alt: "Precast chamber mould fabrication in Hosur",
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
      {
        src: "/images/gallery/box-culvert-mould.webp",
        alt: "Box culvert mould steel fabrication",
        width: 720,
        height: 1600,
        label: "Box Culvert Mould",
      },
    ],
    seo: {
      title: "Precast Mould Manufacturers in Hosur – MountainTop Fabricators",
      description:
        "Explore customised precast concrete moulds, boundary wall moulds, chamber moulds, retaining wall moulds and box culvert moulds in Hosur.",
    },
  },
  {
    slug: "precast-casting-tables",
    title: "Precast Casting Tables",
    shortTitle: "Casting Tables",
    href: "/categories/precast-casting-tables",
    summary:
      "Heavy-duty steel casting tables and tilting tables engineered for flat, rigid precast panel production.",
    heroTitle: "Precast Casting Tables",
    heroSubtitle:
      "Flatness-focused steel casting tables and tilting tables built for demanding precast concrete casting yards.",
    intro:
      "MountainTop Fabricators is a trusted precast casting table manufacturer in Hosur, supplying steel casting tables and precast tilting tables for concrete panel and slab production. Our recent casting table supply and installation and tilting table installation projects for AVS Precast reflect our focus on rigid under-frames, smooth steel casting decks, and practical site execution.",
    capabilities: [
      "Customised precast casting tables and concrete casting tables tailored to plant layout",
      "Precast tilting table fabrication and site installation support",
      "Reinforced structural steel under-frame for rigid deck support",
      "Casting table supply and installation proven at sites including AVS Precast",
    ],
    applications: [
      "Precast wall panel and slab production",
      "Modular precast building components",
      "Tilting table setups for vertical demoulding workflows",
      "Customised precast yard setups across Tamil Nadu and South India",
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
        src: "/images/gallery/precast-casting-table-avs-precast.webp",
        alt: "Casting table supply and installation at AVS Precast",
        width: 1280,
        height: 576,
        label: "Casting Table – AVS Precast",
      },
      {
        src: "/images/gallery/tilting-table-avs-precast.webp",
        alt: "Tilting table installation at AVS Precast",
        width: 1600,
        height: 720,
        label: "Tilting Table – AVS Precast",
      },
      {
        src: "/images/gallery/precast-casting-table-primary.webp",
        alt: "Steel casting table fabrication in Hosur",
        width: 950,
        height: 719,
        label: "Steel Casting Table",
      },
    ],
    seo: {
      title: "Precast Casting & Tilting Tables – MountainTop Fabricators",
      description:
        "Explore customised precast casting tables, tilting tables and steel casting table fabrication solutions from MountainTop Fabricators in Hosur.",
    },
  },
  {
    slug: "bridge-girder-moulds",
    title: "Bridge Girder Moulds",
    shortTitle: "Bridge Girder Moulds",
    href: "/categories/bridge-girder-moulds",
    summary:
      "Heavy steel formwork systems fabricated for infrastructure and precast bridge girder casting.",
    heroTitle: "Bridge Girder Moulds",
    heroSubtitle:
      "Heavy-scale steel girder mould fabrication built for infrastructure and precast beam casting yards.",
    intro:
      "Precast girder casting demands rigid steel formwork capable of maintaining profile alignment across long spans. As bridge girder mould manufacturers in Hosur, MountainTop Fabricators builds custom bridge girder moulds, concrete girder moulds, and precast beam moulds with precision-fabricated side panels, external bracing, and base assemblies for infrastructure projects.",
    capabilities: [
      "Heavy-duty steel girder mould fabrication using structural sections and plate",
      "Segmented custom bridge girder moulds for transport and site erection",
      "External bracing and stiffener frameworks for span alignment",
      "Precast beam moulds aligned with infrastructure project specifications",
    ],
    applications: [
      "Precast bridge girder casting yards",
      "Highway, flyover, and metro infrastructure mould fabrication",
      "Precast beam and heavy civil engineering formwork",
    ],
    heroImage: {
      src: "/images/gallery/bridge-girder-mould.webp",
      alt: "Bridge girder mould steel formwork by MountainTop Fabricators",
      width: 1013,
      height: 756,
      label: "Bridge Girder Mould",
    },
    images: [
      {
        src: "/images/gallery/bridge-girder-mould.webp",
        alt: "Steel bridge girder mould fabrication",
        width: 1013,
        height: 756,
        label: "Bridge Girder Mould Assembly",
      },
      {
        src: "/images/gallery/bridge-girder-mould-2.webp",
        alt: "Large-scale precast girder mould section",
        width: 720,
        height: 1600,
        label: "Girder Mould Structure",
      },
    ],
    seo: {
      title: "Bridge Girder Mould Manufacturers – MountainTop Fabricators",
      description:
        "Discover customised bridge girder moulds and precast steel mould fabrication solutions for infrastructure projects from MountainTop Fabricators, Hosur.",
    },
  },
  {
    slug: "industrial-sheds",
    title: "Industrial Sheds",
    shortTitle: "Industrial Sheds",
    href: "/categories/industrial-sheds",
    summary:
      "Structural steel industrial sheds and PEB shed fabrication for factories, warehouses, and casting yards.",
    heroTitle: "Industrial & PEB Sheds",
    heroSubtitle:
      "Industrial shed and PEB shed fabrication in Hosur engineered for wide-span manufacturing and warehouse facilities.",
    intro:
      "MountainTop Fabricators is among the reliable industrial shed manufacturers and PEB shed manufacturers in Hosur, delivering pre-engineered building fabrication, factory shed fabrication, warehouse shed fabrication, and MS roofing structures. Every column, rafter, and truss assembly is fabricated, supplied, and installed with attention to alignment and weld integrity.",
    capabilities: [
      "Primary structural steel columns, rafters, and truss fabrication",
      "Pre-engineered building (PEB) shed fabrication tailored to operational bay layouts",
      "MS roofing structures, purlins, and secondary structural framing",
      "Supply and site installation support for factory and warehouse sheds",
    ],
    applications: [
      "Factory shed fabrication and manufacturing workshops",
      "Precast concrete casting yards and PEB sheds",
      "Warehouse shed fabrication and logistics bays",
      "Customised MS roofing structures",
    ],
    heroImage: {
      src: "/images/gallery/industrial-peb-shed.webp",
      alt: "Industrial shed and PEB steel structure fabricated by MountainTop Fabricators",
      width: 1079,
      height: 1440,
      label: "Industrial Shed Structure",
    },
    images: [
      {
        src: "/images/gallery/industrial-peb-shed.webp",
        alt: "Industrial shed structural steelwork in Hosur",
        width: 1079,
        height: 1440,
        label: "Industrial Shed Steelwork",
      },
      {
        src: "/images/gallery/gal-peb-shed.webp",
        alt: "PEB shed fabrication and installation",
        width: 1600,
        height: 720,
        label: "PEB Shed",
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
      title: "Industrial & PEB Shed Fabrication in Hosur – MountainTop Fabricators",
      description:
        "Explore industrial shed fabrication, PEB sheds, steel structures and customised industrial roofing solutions from MountainTop Fabricators in Hosur.",
    },
  },
  {
    slug: "ms-fabrication-works",
    title: "MS Fabrication Works",
    shortTitle: "MS Fabrication",
    href: "/categories/ms-fabrication-works",
    summary:
      "Customised mild steel fabrication for structural assemblies, lifting beams, MS water tanks, and portable security cabins.",
    heroTitle: "MS Fabrication Works",
    heroSubtitle:
      "Customised mild steel and structural steel fabrication in Hosur across handling beams, MS water tanks, and prefabricated security cabins.",
    intro:
      "MountainTop Fabricators executes customised MS fabrication works in Hosur for industrial clients across Tamil Nadu and South India. From structural steel fabrication and spider beam fabrication to prefabricated security cabins and MS water tank fabrication, we deliver custom metal fabrication built to project drawings.",
    capabilities: [
      "Custom mild steel fabrication and structural steel fabrication",
      "Spider beam fabrication and specialised industrial handling frames",
      "Prefabricated security cabins and portable site office units",
      "Customised MS water tank fabrication and industrial support structures",
    ],
    applications: [
      "Spider beams and precast lifting frames",
      "Portable and prefabricated security cabins",
      "MS water tanks for industrial and commercial sites",
      "Custom industrial fabrication and metal assemblies",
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
        src: "/images/gallery/portable-security-cabin.webp",
        alt: "Portable security cabin fabricated in mild steel",
        width: 720,
        height: 1600,
        label: "Portable Security Cabin",
      },
      {
        src: "/images/gallery/ms-water-tank.webp",
        alt: "MS water tank fabrication in Hosur",
        width: 1200,
        height: 1600,
        label: "MS Water Tank",
      },
    ],
    seo: {
      title: "MS & Structural Steel Fabrication in Hosur – MountainTop Fabricators",
      description:
        "MountainTop Fabricators offers customised MS fabrication, steel structures, portable security cabins, MS water tanks and industrial fabrication solutions in Hosur.",
    },
  },
];

export function getCategoryBySlug(slug: string): CategoryItem | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
