// What ATA actually holds (confirmed by Jorge, Oct 2026). Every credential shown on the site comes from here.
// Only Epson is a certification; everything else is a dealer / pro-program account. Never write "certified" for those.
import { partnerFiles } from "./image-manifest.generated";

export const founded = 2019;

// No state license yet. The footer shows the "Licensed & insured — FL Lic. #" form only once a number exists
// (set licenseNumber in site-config.ts). Until then it says "Fully insured".
export const insured = true;

export type Credential = {
  id: string;
  label: string; // exact wording for the site
  rail?: string; // short brand name for the partner rail
  href?: string; // ATA's own page for that brand (/partners/<id>), never the brand's site
  logo?: string; // badge file stem in public/img/partners/, shown only once Jorge drops in the dealer-portal artwork
};

export const certifications: Credential[] = [
  { id: "epson", label: "Epson Certified", rail: "Home Cinema", href: "/partners/home-cinema", logo: "epson-certified" },
  { id: "nccer", label: "NCCER-trained (Electrical Levels 1–4)" },
];

// Only brands Jorge has confirmed a program for belong here. Brands we simply install (Ubiquiti) are in `railBrands`.
export const programs: Credential[] = [
  { id: "lutron", label: "Lutron RadioRA 3 Dealer", rail: "Lutron", href: "/partners/lutron", logo: "lutron-ra3-dealer" },
  // Savant tier unconfirmed: plain "Savant" only, never "Authorized Dealer" or "Certified" until Jorge confirms.
  { id: "savant", label: "Savant", rail: "Savant", href: "/partners/savant", logo: "savant" },
  { id: "sonos", label: "Sonos Pro", rail: "Sonos", href: "/partners/sonos", logo: "sonos-pro" },
  { id: "ring", label: "Ring Pro Installer", rail: "Ring", href: "/partners/ring", logo: "ring-pro" },
];

const all = [...certifications, ...programs];
const byId = Object.fromEntries(all.map(c => [c.id, c]));

export const credentialLabel = (id: string) => byId[id]?.label ?? "";

// Brands and systems we lead with that carry no dealer or pro-program claim. They show by name only.
const railBrands: Record<string, Credential> = {
  ubiquiti: { id: "ubiquiti", label: "Ubiquiti", rail: "Ubiquiti", href: "/partners/ubiquiti" },
};

// Rail order is deliberate: control, audio, cinema, security, network. Epson's entry is the Home Cinema page.
// Kept short on purpose: only the brands we lead with. JBL has its own page (/partners/jbl) but is not on the rail.
export const partnerRail: Credential[] = [byId.lutron, byId.savant, byId.sonos, byId.epson, byId.ring, railBrands.ubiquiti];

// Badge artwork path, or null so the rail falls back to text.
export function partnerLogo(credential: Credential) {
  for (const ext of ["svg", "png"]) {
    const file = `${credential.logo}.${ext}`;
    if (credential.logo && partnerFiles.has(file)) return `/img/partners/${file}`;
  }
  return null;
}

// One line under each systems page H1.
const pageCredentials: Record<string, string[]> = {
  "/services/lighting": ["lutron"],
  "/services/automation": ["lutron", "savant", "sonos"],
  "/services/audio-video": ["epson", "sonos"],
  "/services/security": ["ring"],
  "/services/climate": ["lutron"],
  "/services/landscape-lighting": ["lutron"],
  "/lutron-help-line": ["lutron"],
  "/for-builders": ["lutron", "savant", "sonos"],
  "/design-partners": ["lutron", "savant", "sonos"],
};

export function credentialLine(path: string) {
  return pageCredentials[path]?.map(id => byId[id].label).join(" · ");
}

export const footerCredentials = ["lutron", "epson", "sonos", "ring"].map(id => byId[id].label).join(" · ");

