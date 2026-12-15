// One page per brand or system we lead with (/partners/<id>). Credential wording comes from credentials.ts;
// only Epson may say "certified", and a page shows a credential only if credentials.ts has one for it.
//
// Showcase: add real, completed ATA projects to a brand's `projects` list and the page shows them.
// The page images (`image`, `secondImage`) are illustrative page imagery. Never put them in `projects`,
// and never invent a project.
import type { SlotName } from "./images";

export type BrandProject = { title: string; city: string; summary: string; image?: string };

export type BrandPage = {
  id: string; // matches the folder in app/partners/
  name: string;
  image: SlotName; // hero (public/img/brand-<id>*)
  secondImage: SlotName; // image under the four columns
  eyebrow: string;
  credentialId?: string; // credentials.ts id whose label shows under the heading (defaults to `id`)
  metaTitle: string;
  metaDescription: string;
  title: string;
  italic: string;
  intro: string;
  statement: string;
  offer: { title: string; copy: string }[];
  ideal: string[];
  idealHeading?: string;
  callout?: { eyebrow: string; heading: string; copy: string; href: string; link: string };
  related: { label: string; href: string }[];
  projects: BrandProject[];
};

export const brandPages: Record<string, BrandPage> = {
  lutron: {
    id: "lutron",
    name: "Lutron",
    image: "brand-lutron",
    secondImage: "brand-lutron-2",
    eyebrow: "Lighting control",
    metaTitle: "Lutron RadioRA 3 Dealer | Lighting Control | ATA",
    metaDescription: "Lutron RadioRA 3 dealer in Sarasota: whole-home lighting control, keypads, shades and Caséta, designed and installed by All Things Automated.",
    title: "Lutron lighting control,",
    italic: "designed and installed locally.",
    intro: "As a Lutron RadioRA 3 dealer we design whole-home lighting control, keypads and shades, and we support Lutron systems around the clock.",
    statement: "Lighting control is a system, not a gadget: the dimmers, keypads and shades all have to agree.",
    offer: [
      { title: "RadioRA 3", copy: "Whole-home dimming, scenes and schedules with architectural keypads, built as one dependable system." },
      { title: "Caséta", copy: "Smart dimmers and switches for a few rooms or a smaller home, with the same Lutron reliability." },
      { title: "Shades", copy: "Lutron shades that work with the lighting, so light, privacy and heat are handled together." },
      { title: "24/7 support", copy: "Phone support for any Lutron system, no matter who installed it." },
    ],
    ideal: ["New construction and remodels", "Homes with banks of switches", "Owners who want shades and lights on one system", "Existing Lutron owners who need support"],
    idealHeading: "Lighting you feel in every room and barely notice on the wall.",
    callout: {
      eyebrow: "Lutron Help Line · 24/7",
      heading: "Already have a Lutron system? We answer the phone around the clock.",
      copy: "Anyone with a Lutron system can call our help line, no matter who installed it. If the fix needs a visit, we schedule a service call.",
      href: "/lutron-help-line",
      link: "About the help line",
    },
    related: [
      { label: "Lighting control", href: "/services/lighting" },
      { label: "Landscape lighting", href: "/services/landscape-lighting" },
      { label: "Lutron help line", href: "/lutron-help-line" },
    ],
    projects: [],
  },
  savant: {
    id: "savant",
    name: "Savant",
    image: "brand-savant",
    secondImage: "brand-savant-2",
    eyebrow: "Whole-home control",
    metaTitle: "Savant Home Automation | Sarasota | ATA",
    metaDescription: "Savant whole-home automation in Sarasota: lighting, climate, audio, video and scenes in one app, designed and installed by All Things Automated.",
    title: "Savant whole-home",
    italic: "control in one app.",
    intro: "Savant brings lighting, climate, audio, video and scenes together in one app, so the home responds to how you live in it.",
    statement: "One app, one set of scenes, and every system in the house answering to it.",
    offer: [
      { title: "One app", copy: "Lighting, climate, entertainment and security from a single, consistent interface." },
      { title: "Scenes", copy: "One touch sets lights, shades, music and temperature for the moment." },
      { title: "Remote access", copy: "Check on and control the home from anywhere." },
      { title: "Planned as a system", copy: "Designed around the property, not added one device at a time." },
    ],
    ideal: ["Whole-home renovations and new builds", "Homes with several entertainment spaces", "Owners tired of juggling apps", "Properties with lighting, shades and audio to unify"],
    idealHeading: "Built around the way the household actually lives.",
    related: [
      { label: "Home automation", href: "/services/automation" },
      { label: "Lighting control", href: "/services/lighting" },
    ],
    projects: [],
  },
  sonos: {
    id: "sonos",
    name: "Sonos",
    image: "brand-sonos",
    secondImage: "brand-sonos-2",
    eyebrow: "Whole-home audio",
    metaTitle: "Sonos Pro | Whole-Home Audio, Sarasota | ATA",
    metaDescription: "Sonos Pro in Sarasota: multi-room music, architectural speakers and home theater sound, designed and installed by All Things Automated.",
    title: "Sonos audio,",
    italic: "room by room.",
    intro: "As a Sonos Pro we plan multi-room music and home theater sound, from a single room to the whole house and the patio.",
    statement: "Great whole-home audio is mostly planning: where the speakers go and how they are wired before the walls close.",
    offer: [
      { title: "Multi-room music", copy: "Play the same song everywhere or something different in every room." },
      { title: "Architectural speakers", copy: "In-ceiling and in-wall speakers that disappear into the room." },
      { title: "Home theater sound", copy: "Soundbars, subwoofers and surrounds set up and tuned for the space." },
      { title: "Outdoor audio", copy: "Music for the lanai, pool and yard." },
    ],
    ideal: ["New construction with prewire in the walls", "Open-plan homes with several living zones", "Lanais and pool decks", "Owners who want music without a lesson"],
    idealHeading: "Music in every room, controlled the same simple way.",
    related: [
      { label: "Audio & video", href: "/services/audio-video" },
      { label: "Home automation", href: "/services/automation" },
    ],
    projects: [],
  },
  jbl: {
    id: "jbl",
    name: "JBL",
    image: "brand-jbl",
    secondImage: "brand-jbl-2",
    eyebrow: "Speakers & outdoor audio",
    metaTitle: "JBL Speaker Installation | All Things Automated",
    metaDescription: "JBL speaker installation in Sarasota: home theater, in-ceiling and outdoor audio designed and installed by All Things Automated.",
    title: "JBL speakers,",
    italic: "planned for the room.",
    intro: "We design and install JBL speakers for home theater, multi-room music and the lanai, with the wiring, amplification and tuning planned before anything is mounted.",
    statement: "Good speakers disappear into the room. The planning is what makes them sound right.",
    offer: [
      { title: "Home theater sound", copy: "Front, center and surround speakers placed and tuned for the room and the seating." },
      { title: "In-ceiling & in-wall", copy: "Speakers that sit flush with the finish and disappear into the room." },
      { title: "Outdoor & lanai audio", copy: "Weather-rated speakers for the lanai, pool and yard." },
      { title: "Amplification & control", copy: "The right amplifier, clean wiring and one simple way to play music." },
    ],
    ideal: ["Dedicated theaters and media rooms", "Lanais and outdoor kitchens", "New construction with speaker wire in the walls", "Owners who want better sound than a soundbar"],
    idealHeading: "Sound planned for the room, not bolted on afterward.",
    related: [
      { label: "Audio & video", href: "/services/audio-video" },
      { label: "Home automation", href: "/services/automation" },
    ],
    projects: [],
  },
  "home-cinema": {
    id: "home-cinema",
    name: "Home Cinema",
    credentialId: "epson",
    image: "brand-home-cinema",
    secondImage: "brand-cinema-2",
    eyebrow: "Home cinema",
    metaTitle: "Home Cinema Design & Installation | Sarasota | ATA",
    metaDescription: "Home cinema in Sarasota: projector and screen design, surround sound, lighting and one-button control, installed by Epson Certified All Things Automated.",
    title: "Home cinema,",
    italic: "built around the room.",
    intro: "From a dedicated theater to a media room that doubles as the living space, we plan the projector, screen, seating and sound together so the picture looks right from every seat.",
    statement: "A great home cinema is designed as one room: picture, sound, light and seating together.",
    offer: [
      { title: "Projector & screen", copy: "The right projector and screen size for the room, the light and the viewing distance." },
      { title: "Sound to match", copy: "Surround sound designed alongside the picture, with speakers placed for the seating." },
      { title: "Lighting & shades", copy: "Lights dim and shades lower with the movie, so the room is ready on one button." },
      { title: "Layout & acoustics", copy: "Seating, sightlines and wall and ceiling details planned before anything is built." },
    ],
    ideal: ["New construction with a planned theater room", "Existing rooms turned into a media space", "Owners who want movie night on one button", "Families who want a big picture without a big remodel"],
    idealHeading: "A room that is ready when you are.",
    related: [
      { label: "Audio & video", href: "/services/audio-video" },
      { label: "Lighting control", href: "/services/lighting" },
    ],
    projects: [],
  },
  ring: {
    id: "ring",
    name: "Ring",
    image: "brand-ring",
    secondImage: "brand-ring-2",
    eyebrow: "Doorbells & cameras",
    metaTitle: "Ring Pro Installer | Doorbells & Cameras | ATA",
    metaDescription: "Ring Pro Installer in Sarasota: Ring video doorbells, cameras and alarm devices installed by All Things Automated.",
    title: "Ring doorbells",
    italic: "and cameras, installed.",
    intro: "As a Ring Pro Installer we mount and set up Ring doorbells, cameras and alarm devices, with clean wiring and useful alerts.",
    statement: "A doorbell and a few cameras should tell you what matters and stay out of the way the rest of the time.",
    offer: [
      { title: "Video doorbells", copy: "Wired doorbells mounted and connected to the chime and Wi-Fi." },
      { title: "Cameras", copy: "Placed for the views that matter, with motion zones set up." },
      { title: "Alarm", copy: "Sensors and keypads installed and tested." },
      { title: "Alerts that help", copy: "Notifications tuned so they are useful, not noisy." },
    ],
    ideal: ["Homes adding a first doorbell or camera", "Owners who want clean wiring, not dangling cables", "Households that want useful alerts, not noise", "Properties adding Ring to an existing setup"],
    idealHeading: "Set up once, tuned to your home, easy to live with.",
    related: [
      { label: "Security & cameras", href: "/services/security" },
      { label: "UniFi Protect vs. Ring", href: "/blog/unifi-vs-ring-cameras" },
    ],
    projects: [],
  },
  ubiquiti: {
    id: "ubiquiti",
    name: "Ubiquiti",
    image: "brand-ubiquiti",
    secondImage: "brand-ubiquiti-2",
    eyebrow: "Networking & security",
    metaTitle: "Ubiquiti UniFi Wi-Fi & Cameras | Sarasota | ATA",
    metaDescription: "Ubiquiti UniFi networking and UniFi Protect cameras in Sarasota: whole-home Wi-Fi, wired cameras and local recording, designed and installed by All Things Automated.",
    title: "Ubiquiti UniFi,",
    italic: "one network, one system.",
    intro: "We design Ubiquiti UniFi Wi-Fi and UniFi Protect cameras together, so the wiring, coverage and recording are planned as one system and managed from one place.",
    statement: "Wi-Fi and cameras depend on the same wiring, so they should be designed together.",
    offer: [
      { title: "Whole-home Wi-Fi", copy: "Access points placed for the layout, with wired backhaul and outdoor coverage." },
      { title: "UniFi Protect cameras", copy: "Wired cameras placed for entries, driveways and yards, with recording at the property." },
      { title: "Built on a plan", copy: "Network, power and cable designed together instead of added device by device." },
      { title: "One place to manage", copy: "Network and cameras in one interface, documented before we leave." },
    ],
    ideal: ["New construction before the walls close", "Large homes and homes with a pool, dock or guest house", "Owners who want local recording", "Anyone whose Wi-Fi drops in the rooms that matter"],
    idealHeading: "A network built for the whole property.",
    related: [
      { label: "Networking & Wi-Fi", href: "/services/networking" },
      { label: "Security & cameras", href: "/services/security" },
      { label: "UniFi Protect vs. Ring", href: "/blog/unifi-vs-ring-cameras" },
    ],
    projects: [],
  },
};

export const brandOrder = ["lutron", "savant", "sonos", "jbl", "home-cinema", "ring", "ubiquiti"];
