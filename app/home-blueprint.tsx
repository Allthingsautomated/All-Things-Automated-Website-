import { BlueprintExplorer } from "./blueprint-explorer";
import { Arrow } from "./site";
import { bookPath } from "./site-config";

// "One home, mapped": an original illustrative plan with the systems we design, linked to their service pages.
export function HomeBlueprint() {
  return (
    <section className="blueprint" id="blueprint" aria-labelledby="blueprint-title">
      <div className="bpHead shell">
        <p className="eyebrow light">Whole-home systems plan</p>
        <h2 id="blueprint-title">One home, <em>mapped.</em></h2>
        <p>Lighting, shades, sound, climate, security, network and power, drawn on a single plan the way we design a project. Select a number to see how each system fits.</p>
      </div>
      <div className="shell"><BlueprintExplorer /></div>
      <div className="bpFoot shell">
        <p>Illustrative plan of a typical Gulf Coast home, not a completed project.</p>
        <a className="button" href={bookPath}>Book an assessment <Arrow /></a>
      </div>
    </section>
  );
}
