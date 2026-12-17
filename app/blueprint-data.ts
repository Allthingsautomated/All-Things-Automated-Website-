// The systems shown on the home-page "whole home, mapped" plan. Copy follows the service pages;
// the plan itself is an illustration, not a completed project.
export type BlueprintSystem = {
  id: string;
  label: string;
  title: string;
  copy: string;
  href: string;
  // Pin position on the 1200 x 760 plan.
  x: number;
  y: number;
};

export const blueprintSystems: BlueprintSystem[] = [
  {
    id: "lighting",
    label: "Lighting control",
    title: "Keypads, not banks of switches.",
    copy: "Architectural keypads and whole-home scenes replace rows of switches, so every button has a clear purpose.",
    href: "/services/lighting",
    x: 582,
    y: 452,
  },
  {
    id: "shades",
    label: "Shades",
    title: "Natural light, on a schedule.",
    copy: "Motorized shades follow time-based routines and join scenes, balancing daylight, privacy and energy use.",
    href: "/services/lighting",
    x: 725,
    y: 176,
  },
  {
    id: "audio",
    label: "Whole-home music",
    title: "Sound in every room, with no visible clutter.",
    copy: "In-ceiling and outdoor speakers play one source everywhere, or give each space its own control.",
    href: "/services/audio-video",
    x: 735,
    y: 300,
  },
  {
    id: "theater",
    label: "Theater and television",
    title: "A room that works without a lesson.",
    copy: "Mounting, wiring, equipment and control are planned before the wall is finished, so operation stays simple.",
    href: "/services/audio-video",
    x: 720,
    y: 464,
  },
  {
    id: "climate",
    label: "Climate",
    title: "Comfort that follows the household.",
    copy: "Setbacks, room awareness and away, sleep and arrival modes coordinate climate with lights, shades and security.",
    href: "/services/climate",
    x: 350,
    y: 282,
  },
  {
    id: "security",
    label: "Security",
    title: "Coverage planned around entrances and approaches.",
    copy: "Camera locations and lenses are chosen for entries, blind spots and identification, with footage kept on local hardware.",
    href: "/services/security",
    x: 650,
    y: 566,
  },
  {
    id: "network",
    label: "Wi-Fi and wiring",
    title: "The system behind every other system.",
    copy: "Access points are placed around construction and real demand, with CAT6 pathways back to one managed equipment rack.",
    href: "/services/networking",
    x: 462,
    y: 448,
  },
  {
    id: "landscape",
    label: "Landscape lighting",
    title: "Safe arrival, and a home worth coming back to.",
    copy: "Layered light for the walk, driveway, trees and lanai, following sunset schedules and joining whole-home scenes.",
    href: "/services/landscape-lighting",
    x: 480,
    y: 596,
  },
  {
    id: "solar",
    label: "Solar and Powerwall",
    title: "Planned around the roof and the panel.",
    copy: "Solar layout and battery storage are sized to the home's electrical service and how it actually uses energy.",
    href: "/services/solar-tesla",
    x: 232,
    y: 420,
  },
  {
    id: "ev",
    label: "EV charging",
    title: "It starts at the panel, not the charger.",
    copy: "Panel capacity is confirmed first, then a hardwired charger or 240V outlet goes where the cable reaches the car.",
    href: "/services/ev-chargers",
    x: 326,
    y: 454,
  },
];
