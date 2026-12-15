import { BrandPageView, brandMeta } from "../../brand-page";
import { brandPages } from "../../partners";

export const metadata = brandMeta(brandPages["home-cinema"]);

export default function Page() { return <BrandPageView brand={brandPages["home-cinema"]} />; }
