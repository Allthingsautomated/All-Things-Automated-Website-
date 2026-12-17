"use client";

import { useState } from "react";
import { blueprintSystems, type BlueprintSystem } from "./blueprint-data";

// An original, illustrative plan of a Gulf Coast home. Walls, rooms and furniture are fixed;
// each numbered system has its own overlay layer that lights up in blue when selected.

const rad = (deg: number) => (deg * Math.PI) / 180;

// Camera field-of-view wedge. Angles are SVG degrees: 0 = east, 90 = south.
function wedge(cx: number, cy: number, dir: number, fov: number, r: number) {
  const a1 = rad(dir - fov / 2);
  const a2 = rad(dir + fov / 2);
  const p = (a: number) => `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
  return `M${cx} ${cy} L${p(a1)} A${r} ${r} 0 0 1 ${p(a2)} Z`;
}

const range = (from: number, to: number, step: number) => {
  const out: number[] = [];
  for (let v = from; v <= to; v += step) out.push(v);
  return out;
};

// Solid wall segments: [x1, y1, x2, y2]. Openings are simply left out.
const exteriorWalls: [number, number, number, number][] = [
  [170, 140, 560, 140], [890, 140, 930, 140],
  [170, 140, 170, 520],
  [170, 520, 190, 520], [380, 520, 562, 520], [598, 520, 830, 520], [900, 520, 930, 520],
  [930, 140, 930, 215], [930, 355, 930, 520],
];
const interiorWalls: [number, number, number, number][] = [
  [400, 140, 400, 230], [400, 262, 400, 440], [400, 476, 400, 520],
  [520, 140, 520, 230], [520, 330, 520, 520],
  [170, 330, 520, 330],
  [640, 400, 690, 400], [726, 400, 840, 400], [876, 400, 930, 400],
  [640, 400, 640, 520], [800, 400, 800, 520],
];

const trees: [number, number, number][] = [
  [108, 236, 40], [118, 430, 34], [330, 592, 38], [770, 594, 44], [905, 592, 34], [1040, 566, 40],
];

const downlights: [number, number][] = [
  ...range(560, 880, 80).flatMap(x => range(190, 350, 80).map(y => [x, y] as [number, number])),
  [230, 200], [300, 200], [230, 290], [300, 290], [460, 200], [460, 290],
  [580, 470], [260, 420], [330, 470], [860, 450],
];

const keypads: [number, number][] = [[604, 484], [526, 360], [176, 214], [646, 440]];

const cameras: { x: number; y: number; dir: number; fov: number; r: number }[] = [
  { x: 580, y: 520, dir: 90, fov: 96, r: 112 },
  { x: 176, y: 520, dir: 58, fov: 80, r: 100 },
  { x: 1108, y: 196, dir: 138, fov: 84, r: 120 },
  { x: 700, y: 140, dir: 270, fov: 96, r: 58 },
];

const accessPoints: [number, number][] = [[640, 270], [285, 262], [720, 452], [1020, 330], [460, 200]];

function KeypadMark({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x - 5} ${y - 8})`}>
      <rect width="10" height="16" rx="1.5" fill="currentColor" fillOpacity=".18" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="5" cy="4.5" r="1.2" fill="currentColor" />
      <circle cx="5" cy="8" r="1.2" fill="currentColor" />
      <circle cx="5" cy="11.5" r="1.2" fill="currentColor" />
    </g>
  );
}

function Plan({ active }: { active: string }) {
  const on = (id: string) => (active === id ? "bpLayer on" : "bpLayer");
  return (
    <>
      <defs>
        <clipPath id="bpHouseClip"><rect x="170" y="140" width="940" height="380" /></clipPath>
      </defs>

      {/* Lot: property line, street, drive, walk, trees */}
      <rect x="70" y="80" width="1060" height="560" className="bpProperty" />
      <line x1="0" y1="650" x2="1200" y2="650" className="bpCurb" />
      <text x="600" y="676" textAnchor="middle" className="bpStreet">STREET</text>
      <rect x="190" y="520" width="190" height="130" className="bpPaving" />
      <rect x="568" y="520" width="24" height="130" className="bpPaving" />
      {trees.map(([x, y, r]) => (
        <g key={`${x}-${y}`} className="bpTree">
          <circle cx={x} cy={y} r={r} />
          <circle cx={x} cy={y} r="2.5" className="bpDot" />
        </g>
      ))}

      {/* Roof overhang */}
      <rect x="150" y="120" width="800" height="420" className="bpRoof" />

      {/* Lanai, pool and rooms */}
      <rect x="930" y="190" width="182" height="252" className="bpLanai" />
      <rect x="978" y="222" width="108" height="176" rx="28" className="bpPool" />
      <rect x="1000" y="410" width="22" height="14" className="bpFurn" />
      <rect x="1030" y="410" width="22" height="14" className="bpFurn" />

      {/* Furniture, kept faint so the systems read first */}
      <g className="bpFurn">
        <rect x="258" y="152" width="86" height="78" rx="3" /><rect x="268" y="156" width="28" height="16" rx="2" /><rect x="306" y="156" width="28" height="16" rx="2" />
        <rect x="232" y="158" width="18" height="18" /><rect x="352" y="158" width="18" height="18" />
        <rect x="700" y="146" width="190" height="28" /><rect x="738" y="205" width="140" height="42" rx="2" />
        <circle cx="620" cy="216" r="30" /><rect x="598" y="296" width="130" height="40" rx="4" /><rect x="630" y="258" width="66" height="26" rx="2" />
        <rect x="822" y="446" width="96" height="62" rx="3" /><rect x="832" y="450" width="32" height="16" rx="2" /><rect x="872" y="450" width="32" height="16" rx="2" />
        <rect x="536" y="506" width="22" height="9" />
        {range(666, 762, 32).map(x => <rect key={`s1${x}`} x={x} y="424" width="22" height="16" rx="3" />)}
        {range(666, 762, 32).map(x => <rect key={`s2${x}`} x={x} y="460" width="22" height="16" rx="3" />)}
      </g>

      {/* Walls */}
      <g className="bpWalls">
        {exteriorWalls.map(([x1, y1, x2, y2]) => <line key={`e${x1}${y1}${x2}${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} className="bpExt" />)}
        {interiorWalls.map(([x1, y1, x2, y2]) => <line key={`i${x1}${y1}${x2}${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} className="bpInt" />)}
      </g>
      <g className="bpGlass">
        <line x1="560" y1="140" x2="890" y2="140" /><line x1="210" y1="140" x2="360" y2="140" />
        <line x1="930" y1="215" x2="930" y2="355" /><line x1="830" y1="520" x2="900" y2="520" />
      </g>
      <line x1="190" y1="520" x2="380" y2="520" className="bpGarageDoor" />
      <g className="bpDoors">
        <path d="M562 520 L562 484 M562 484 A36 36 0 0 1 598 520" />
        <path d="M400 476 L436 476 M436 476 A36 36 0 0 0 400 440" />
        <path d="M690 400 L690 436 M690 436 A36 36 0 0 0 726 400" />
        <path d="M840 400 L840 436 M840 436 A36 36 0 0 0 876 400" />
        <path d="M400 262 L368 262 M368 262 A32 32 0 0 1 400 230" />
      </g>

      {/* Grid bubbles and north arrow */}
      <g className="bpGrid">
        {[["A", 170], ["B", 400], ["C", 520], ["D", 640], ["E", 800], ["F", 930]].map(([l, x]) => (
          <g key={l}><line x1={x as number} y1="108" x2={x as number} y2="130" /><circle cx={x as number} cy="96" r="13" /><text x={x as number} y="101" textAnchor="middle">{l}</text></g>
        ))}
        {[["1", 140], ["2", 330], ["3", 400], ["4", 520]].map(([l, y]) => (
          <g key={l}><line x1="118" y1={y as number} x2="162" y2={y as number} /><circle cx="104" cy={y as number} r="13" /><text x="104" y={(y as number) + 5} textAnchor="middle">{l}</text></g>
        ))}
        <g transform="translate(1080 112)"><circle r="17" /><path d="M0 -12 L5 6 L0 3 L-5 6 Z" className="bpNorth" /><text y="-22" textAnchor="middle">N</text></g>
      </g>

      {/* Room names */}
      <g className="bpRooms">
        <text x="186" y="318">PRIMARY SUITE</text><text x="414" y="318">HALL</text><text x="186" y="508">GARAGE</text>
        <text x="414" y="508">UTILITY</text><text x="534" y="414">FOYER</text><text x="652" y="414">THEATER</text>
        <text x="812" y="414">GUEST</text><text x="536" y="164">GREAT ROOM</text><text x="944" y="466">LANAI</text>
        <text x="1032" y="316" textAnchor="middle">POOL</text>
      </g>

      {/* System layers */}
      <g className={on("lighting")}>
        {downlights.map(([x, y]) => <g key={`d${x}${y}`}><circle cx={x} cy={y} r="3.6" fill="none" stroke="currentColor" strokeWidth="1.2" /><circle cx={x} cy={y} r="1" fill="currentColor" /></g>)}
        {keypads.map(([x, y]) => <KeypadMark key={`k${x}${y}`} x={x} y={y} />)}
      </g>

      <g className={on("shades")}>
        {[[560, 150, 890, 150], [210, 150, 360, 150], [838, 512, 892, 512]].map(([x1, y1, x2, y2]) => <line key={`sh${x1}`} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="5" strokeDasharray="2 5" />)}
        <line x1="921" y1="222" x2="921" y2="348" strokeWidth="5" strokeDasharray="2 5" />
      </g>

      <g className={on("audio")}>
        {[[566, 170], [884, 170], [566, 380], [884, 380], [230, 246], [1100, 226], [1100, 410]].map(([x, y]) => <g key={`sp${x}${y}`}><circle cx={x} cy={y} r="7.5" fill="none" stroke="currentColor" strokeWidth="1.4" /><circle cx={x} cy={y} r="2.6" fill="currentColor" /></g>)}
      </g>

      <g className={on("theater")}>
        <line x1="662" y1="513" x2="778" y2="513" strokeWidth="6" strokeLinecap="round" />
        <circle cx="720" cy="436" r="6" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M720 436 L664 513 M720 436 L776 513" strokeWidth="1" strokeDasharray="3 4" />
        {[[656, 410], [784, 410]].map(([x, y]) => <circle key={`ts${x}`} cx={x} cy={y} r="5" fill="currentColor" />)}
      </g>

      <g className={on("climate")}>
        {[[388, 190], [528, 300], [810, 470]].map(([x, y]) => <g key={`th${x}`}><rect x={x - 7} y={y - 7} width="14" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" /><circle cx={x} cy={y} r="3" fill="currentColor" /></g>)}
        <path d="M232 196 q8 -8 16 0 t16 0 t16 0" fill="none" stroke="currentColor" strokeWidth="1.3" />
      </g>

      <g className={on("security")}>
        {cameras.map(c => <path key={`w${c.x}${c.y}`} d={wedge(c.x, c.y, c.dir, c.fov, c.r)} fill="currentColor" fillOpacity=".12" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" />)}
        {cameras.map(c => <g key={`c${c.x}${c.y}`}><circle cx={c.x} cy={c.y} r="8" fill="#1d201d" stroke="currentColor" strokeWidth="2" /><circle cx={c.x} cy={c.y} r="2.6" fill="currentColor" /></g>)}
        <circle cx="610" cy="520" r="4.5" fill="currentColor" />
      </g>

      <g className={on("network")}>
        <g clipPath="url(#bpHouseClip)">
          {accessPoints.map(([x, y]) => <g key={`ap${x}${y}`}><circle cx={x} cy={y} r="64" fill="currentColor" fillOpacity=".06" stroke="currentColor" strokeWidth="1" strokeDasharray="3 6" /><circle cx={x} cy={y} r="118" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 8" /></g>)}
        </g>
        <path d="M444 372 H492 M492 200 V452 M492 270 H640 M492 262 H285 M492 452 H720 M492 330 H1012 M492 200 H468" fill="none" stroke="currentColor" strokeWidth="1.3" strokeDasharray="2 4" />
        {accessPoints.map(([x, y]) => <g key={`am${x}${y}`}><circle cx={x} cy={y} r="8" fill="#1d201d" stroke="currentColor" strokeWidth="1.8" /><path d={`M${x - 4} ${y + 1} q4 -6 8 0 M${x - 2} ${y + 3.5} q2 -3 4 0`} fill="none" stroke="currentColor" strokeWidth="1.3" /></g>)}
        <rect x="414" y="346" width="30" height="52" rx="2" fill="currentColor" fillOpacity=".16" stroke="currentColor" strokeWidth="1.6" />
        {range(354, 390, 9).map(y => <line key={`rk${y}`} x1="419" y1={y} x2="439" y2={y} stroke="currentColor" strokeWidth="1.4" />)}
      </g>

      <g className={on("landscape")}>
        {range(540, 640, 25).flatMap(y => [558, 602].map(x => [x, y])).concat(range(540, 640, 32).flatMap(y => [182, 388].map(x => [x, y]))).map(([x, y]) => (
          <g key={`pl${x}${y}`}><circle cx={x} cy={y} r="11" fill="currentColor" fillOpacity=".14" /><circle cx={x} cy={y} r="3.4" fill="currentColor" /></g>
        ))}
        {trees.map(([x, y, r]) => <path key={`up${x}${y}`} d={`M${x - 6} ${y + r - 4} L${x} ${y + r - 15} L${x + 6} ${y + r - 4} Z`} fill="currentColor" />)}
        <path d="M938 196 H1106 M938 438 H1106" stroke="currentColor" strokeWidth="2.4" strokeDasharray="1 7" strokeLinecap="round" />
      </g>

      <g className={on("solar")}>
        <rect x="176" y="392" width="18" height="46" rx="2" fill="currentColor" fillOpacity=".2" stroke="currentColor" strokeWidth="1.6" />
        <rect x="176" y="350" width="16" height="28" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <line x1="184" y1="354" x2="184" y2="374" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 3" />
        <path d="M184 392 V378" stroke="currentColor" strokeWidth="1.4" />
      </g>

      <g className={on("ev")}>
        <rect x="388" y="364" width="12" height="20" rx="2" fill="currentColor" fillOpacity=".2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M388 380 C366 380 372 424 350 424" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="346" cy="424" r="3.4" fill="currentColor" />
      </g>
    </>
  );
}

function Pin({ system, index, active, onSelect }: { system: BlueprintSystem; index: number; active: boolean; onSelect: (id: string) => void }) {
  const label = system.label.toUpperCase();
  const pill = label.length * 9.4 + 28;
  return (
    <g
      className={active ? "bpPin on" : "bpPin"}
      transform={`translate(${system.x} ${system.y})`}
      role="button"
      tabIndex={0}
      aria-label={`${index + 1}. ${system.label}`}
      aria-pressed={active}
      onClick={() => onSelect(system.id)}
      onFocus={() => onSelect(system.id)}
      onMouseEnter={() => onSelect(system.id)}
      onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onSelect(system.id); } }}
    >
      <circle r="36" className="bpHit" />
      <circle r="17" className="bpPulse" />
      <circle r="17" className="bpPinDot" />
      <text y="6" textAnchor="middle" className="bpPinNum">{index + 1}</text>
      {active && (
        <g className="bpPill" transform={`translate(${-pill / 2} -52)`}>
          <rect width={pill} height="24" rx="2" />
          <text x="13" y="16.5">{label}</text>
        </g>
      )}
    </g>
  );
}

export function BlueprintExplorer() {
  const [active, setActive] = useState(blueprintSystems[0].id);
  return (
    <div className="bpBody">
      <div className="bpMap">
        <svg viewBox="0 0 1200 760" role="group" aria-label="Illustrative whole-home systems plan with ten numbered systems">
          <Plan active={active} />
          {blueprintSystems.map((system, index) => (
            <Pin key={system.id} system={system} index={index} active={active === system.id} onSelect={setActive} />
          ))}
          <g className="bpTitleBlock" transform="translate(826 688)">
            <rect width="304" height="56" />
            <text x="14" y="21" className="bpTbMain">ALL THINGS AUTOMATED</text>
            <text x="14" y="38" className="bpTbSub">WHOLE-HOME SYSTEMS PLAN</text>
            <text x="14" y="51" className="bpTbNote">ILLUSTRATIVE PLAN, NOT A COMPLETED PROJECT</text>
          </g>
        </svg>
        <p className="bpHint">Swipe the plan sideways, or choose a system below.</p>
      </div>
      <div className="bpPanel">
        <div className="bpDetail" aria-live="polite">
          {blueprintSystems.map((system, index) => (
            <article key={system.id} hidden={active !== system.id}>
              <p className="bpKicker"><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{system.label}</p>
              <h3>{system.title}</h3>
              <p>{system.copy}</p>
              <a href={system.href}>Explore this system <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
        <ol className="bpList">
          {blueprintSystems.map((system, index) => (
            <li key={system.id} className={active === system.id ? "on" : undefined}>
              <button type="button" aria-pressed={active === system.id} onClick={() => setActive(system.id)}>
                <span className="bpNum" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span className="bpName">{system.label}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
