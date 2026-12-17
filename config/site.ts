export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://mountaintopfabricators.in";

export const COMPANY_INFO = {
  name: "MountainTop Fabricators",
  shortName: "MountainTop",
  tagline: "Industrial Fabrication & Precast Mould Manufacturing",
  location: "Hosur, Tamil Nadu, India",
  serviceAreas: [
    "Hosur",
    "New SIDCO Industrial Estate",
    "Krishnagiri",
    "Tamil Nadu",
    "Bengaluru",
    "Karnataka",
    "South India",
    "India",
  ],
  address: {
    line1: "Plot No. 2, New SIDCO Industrial Estate,",
    line2: "Hosur – 635109, Tamil Nadu, India.",
    full: "Plot No. 2, New SIDCO Industrial Estate, Hosur – 635109, Tamil Nadu, India.",
  },
  phones: [
    {
      display: "+91 6360131435",
      href: "tel:+916360131435",
      raw: "916360131435",
    },
    {
      display: "+91 9663492335",
      href: "tel:+919663492335",
      raw: "919663492335",
    },
  ],
  email: {
    display: "antojacob777@gmail.com",
    href: "mailto:antojacob777@gmail.com",
  },
  social: {
    facebook: "https://www.facebook.com/share/18hALtFtky/",
  },
  whatsapp: {
    number: "916360131435",
    display: "+91 6360131435",
    baseUrl: "https://wa.me/916360131435",
    defaultMessage:
      "Hello MountainTop Fabricators, I would like to enquire about your fabrication services.",
  },
  logo: {
    src: "/images/logo/mountaintop-logo.png",
    alt: "MountainTop Fabricators Official Logo",
    width: 564,
    height: 345,
  },
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(
    message || COMPANY_INFO.whatsapp.defaultMessage
  );
  return `${COMPANY_INFO.whatsapp.baseUrl}?text=${text}`;
}

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Categories", href: "/categories", hasDropdown: true },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
] as const;
