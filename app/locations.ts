// The cities on /service-area. Each one is a short section with an anchor (/service-area#<slug>).
// No pricing, and no claims beyond what we actually do.

export type Location = {
  slug: string;
  city: string;
  county: string;
  summary: string;
  links: { href: string; label: string }[];
};

export const locations: Record<string, Location> = {
  sarasota: {
    slug: "sarasota",
    city: "Sarasota",
    county: "Sarasota County · home base",
    summary: "Sarasota is home base. We started here in 2019, and most of our week is spent in Sarasota homes: downtown condos, mid-century houses near the bay, new builds east of I-75, and the barrier islands. On Siesta Key, Bird Key and Longboat Key we choose exterior cameras, landscape fixtures and enclosures that stand up to salt air, and plan surge protection and battery backup for storm season.",
    links: [
      { href: "/services/lighting", label: "Lutron RadioRA 3 lighting control" },
      { href: "/services/security", label: "Cameras & security" },
      { href: "/services/landscape-lighting", label: "Landscape & architectural lighting" },
    ],
  },
  "lakewood-ranch": {
    slug: "lakewood-ranch",
    city: "Lakewood Ranch",
    county: "Manatee & Sarasota Counties",
    summary: "One of the busiest places on the Gulf Coast for new construction, which makes it the best place to get a smart home right: before the drywall goes up. We work alongside your builder and electrician at rough-in, and we upgrade finished homes with wireless Lutron RadioRA 3, wired access points and cameras planned around association guidelines.",
    links: [
      { href: "/blog/new-construction-smart-home-prewire", label: "What to prewire for a smart home" },
      { href: "/services/networking", label: "Home networking & Wi-Fi" },
      { href: "/services/ev-chargers", label: "EV charger installation" },
    ],
  },
  bradenton: {
    slug: "bradenton",
    city: "Bradenton",
    county: "Manatee County",
    summary: "From established neighborhoods along the Manatee River to newer communities east of town and homes near Anna Maria Island. Older homes need a plan that respects the existing wiring, and we check the electrical panel before recommending anything, especially for EV chargers. Near the water we use corrosion-resistant hardware and plan battery backup so cameras and the internet connection keep running through short outages.",
    links: [
      { href: "/services/security", label: "Cameras & security" },
      { href: "/services/ev-chargers", label: "EV charger installation" },
      { href: "/lutron-help-line", label: "Lutron Help Line (24/7)" },
    ],
  },
  venice: {
    slug: "venice",
    city: "Venice",
    county: "Sarasota County",
    summary: "From the historic streets of Venice Island to golf and gated communities inland. Many owners split the year between Venice and somewhere else, so we set up cameras, a network that stays up, climate control and lighting schedules that can be checked and managed remotely, and we work within association rules and gate access.",
    links: [
      { href: "/services/climate", label: "Smart climate & energy control" },
      { href: "/services/solar-tesla", label: "Tesla solar & Powerwall" },
      { href: "/services/audio-video", label: "Whole-home & lanai audio" },
    ],
  },
  tampa: {
    slug: "tampa",
    city: "Tampa",
    county: "Hillsborough County",
    summary: "We are based in Sarasota and take on Tampa projects, particularly Lutron RadioRA 3 lighting control and support for existing Lutron systems. Because Tampa is outside our home base, we focus on lighting control there. Call to talk through the scope and schedule, and we will tell you plainly whether we are the right team for it.",
    links: [
      { href: "/services/lighting", label: "Lutron RadioRA 3 lighting control" },
      { href: "/lutron-help-line", label: "Lutron Help Line (24/7)" },
      { href: "/for-builders", label: "For builders & designers" },
    ],
  },
};

export const locationOrder = ["sarasota", "lakewood-ranch", "bradenton", "venice", "tampa"];
