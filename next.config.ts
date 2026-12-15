import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep links from the previous version of the site working.
  async redirects() {
    return [
      { source: "/schedule", destination: "/book", permanent: true },
      { source: "/pricing", destination: "/services", permanent: true },
      { source: "/electrical", destination: "/services", permanent: true },
      { source: "/admin", destination: "/", permanent: false },
      { source: "/blog/5-things-to-know", destination: "/blog", permanent: true },
      { source: "/blog/ai-smart-home-2025", destination: "/blog", permanent: true },
      // Cities are sections of one page now.
      { source: "/sarasota", destination: "/service-area", permanent: true },
      { source: "/lakewood-ranch", destination: "/service-area", permanent: true },
      { source: "/bradenton", destination: "/service-area", permanent: true },
      { source: "/venice", destination: "/service-area", permanent: true },
      { source: "/tampa", destination: "/service-area", permanent: true },
      // Brand pages we no longer carry, and Epson's page is now Home Cinema.
      { source: "/partners/epson", destination: "/partners/home-cinema", permanent: true },
      { source: "/partners/nest", destination: "/services/climate", permanent: true },
      { source: "/partners/eero", destination: "/services/networking", permanent: true },
      { source: "/partners/lorex", destination: "/services/security", permanent: true },
      { source: "/partners/leviton", destination: "/services/lighting", permanent: true },
    ];
  },
};

export default nextConfig;
