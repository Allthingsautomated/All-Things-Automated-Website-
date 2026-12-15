import { BrandPageView, brandMeta } from "../../brand-page";
import { brandPages } from "../../partners";

export const metadata = brandMeta(brandPages.unifi);

export default function Page() { return <BrandPageView brand={brandPages.unifi} />; }
