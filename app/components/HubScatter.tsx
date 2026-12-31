import styles from "./hubScatter.module.css";
import { plaqueDomain, countryDomain, sqrtTicks } from "../lib/hubScatterScale";

/**
 * "The shape of the field" — the board's careers on two axes.
 *
 * The grid ranks. This says the thing a ranked grid cannot: the artists are
 * different SHAPES. Countries wide against plaques deep, so Seyi Vibez reads as
 * the deepest home-market record on the board rather than a short bar, and Tyla
 * as the widest reach rather than a small one — before a reader opens a page.
 *
 * Geometry, scales, colours and label nudges are the delivered design's own
 * (Afrobeats Board.dc.html). Pure SVG, rendered on the server, no motion — the
 * chart board is engraved, per the spec. Every dot is a computed pair: x is the
 * artist's country count, y is their plaque count, neither ever typed.
 *
 * TYPE THAT DOES NOT SCALE (debug item V-afrobeats-03, option b, Paul's call
 * of 7 Oct 2026). The design draws the plot in a 1280×330 viewBox, and as one
 * scaled picture its 11-unit names rendered at ~10px at 1440 and ~7px at 1024,
 * under the site's 11px floor. So the plot keeps the design's 1280×330 frame
 * as PROPORTIONS — every rule, gridline and dot sits at the same fraction of
 * the plot it always did (pctX/pctY) — but the outer svg has no viewBox, so a
 * user unit is a CSS pixel: the type is set at 11px and stays 11px at every
 * width. Each dot is a nested <svg> anchored at its fraction of the plot, and
 * its label, figures and hairline are drawn in pixels from the dot's centre,
 * so a label keeps its offset from its own dot however wide the plot is.
 * Below 1240px the module is hidden (hubScatter.module.css), as the phone
 * screen never shows it.
 *
 * SQUARE-ROOT Y, 440px TALL (site review 8 Oct 2026, Job 5 · J5-4 (d)). On a
 * linear axis the deepest record set the scale and eighteen careers sat in
 * the bottom 40%; on √ plaques they spread up the plot (Seyi Vibez's 102
 * lands near 60%, not 35%). The frame is a fixed 440px high, x still a
 * fraction of its width; the y ticks come from the deepest dot (sqrtTicks)
 * with a gridline each, and the key under the plot names the dots where they
 * fall rather than in typed words.
 */

export interface ScatterDot {
  slug: string;
  name: string;
  countries: number;
  plaques: number;
  anchor: boolean;
}

// The design's scales. The axis rules deliberately overshoot the data domain —
// x to 1240 though 26 countries lands at 1220, y up to 20 though the domain's
// top lands at 30 — so no dot ever sits on the frame.
// x: the design's 26, until the data outgrows it — lib/hubScatterScale.ts.
const xScale = (domain: number) => (c: number) => 70 + (c / domain) * 1150;
/** The 440px frame (J5-4 (d)): the x rule at 390, the y rule's top at 20. */
const AXIS_Y = 390;
const TOP_Y = 20;
const DOMAIN_TOP_Y = 30;
// y: the square root of plaques over the domain (J5-4 (d)); the domain is the
// design's 240 until the data outgrows it — lib/hubScatterScale.ts.
const yScale = (domain: number) => (p: number) => AXIS_Y - Math.sqrt(p / domain) * (AXIS_Y - DOMAIN_TOP_Y);

const GRID_X = [0, 5, 10, 15, 20, 25];

/** The frame, 1280 wide in the design's units and 440px high: a position in
 *  it, as a fraction of the plot. */
const FRAME_W = 1280;
const FRAME_H = 440;
const pctX = (x: number) => `${+((x / FRAME_W) * 100).toFixed(4)}%`;
const pctY = (y: number) => `${+((y / FRAME_H) * 100).toFixed(4)}%`;
/** Every word and figure in the plot: the site's 11px label floor, in pixels. */
const TYPE = 11;

/**
 * Per-dot label nudges, from the design. They are hand-tuned because four pairs
 * collide otherwise: Burna and Wizkid hang left so they do not run off the right
 * edge; Tems hangs left and down to clear Rema and Tyla; Davido and Omah Lay
 * share a country count exactly, so one lifts and the other drops.
 *
 * Offsets are PIXELS from the dot's centre (they were viewBox units, which
 * scaled with the plot), and the type is 11px at every width.
 */
interface Place {
  anchor: "start" | "end";
  dx: number;
  dy: number;
  /** Name and figures on one line — only where two lines have no room. */
  inline?: boolean;
  /** A hairline from the dot to a label that cannot sit beside it, as
   *  [x1, y1, x2, y2] relative to the dot's centre. */
  leader?: [number, number, number, number];
}

// 14 Oct 2026 (J5-4 (d)): on the √ axis the bottom-left corner opens up, and
// every label was re-measured on the 440px frame across 1240–1920
// (tests/hubScatterLabels.test.tsx). The entries that still clear stay as they
// were; Olamide, Black Sherif and Tiwa Savage no longer need the long
// hairlines over Seyi Vibez's label — each now sits beside its own dot — and
// Kizz Daniel moves 2px down.
const PLACE: Record<string, Place> = {
  "burna-boy": { anchor: "end", dx: -16, dy: -14 },
  wizkid: { anchor: "end", dx: -14, dy: -12 },
  // 23 Dec 2026: on one line and 2px higher, which leaves ODUMODUBLVCK's label
  // its room below (see the five who joined that day, at the end).
  "seyi-vibez": { anchor: "start", dx: 14, dy: -6, inline: true },
  davido: { anchor: "start", dx: 12, dy: -10 },
  // 11 Nov 2026: Rema's ZA Gold moved his dot to 86 plaques in 24 countries,
  // onto Tyla's label. dy −10 → −12 lifts his figures clear of her name and
  // her dot; the label stays up and right of his own dot.
  // 16 Dec 2026: Tyla's four South African certifications raised her dot from
  // 76 to 80, back under his figures. dy −12 → −18 clears her dot and her name
  // at every width.
  rema: { anchor: "start", dx: 12, dy: -18 },
  // 7 Oct 2026 (V-afrobeats-03, option b): dy 4 → −9, so Kizz Daniel's name
  // can run under the figures; see the bottom-left note below.
  asake: { anchor: "start", dx: 14, dy: -9 },
  tems: { anchor: "end", dx: -12, dy: 16 },
  tyla: { anchor: "start", dx: 12, dy: 6 },
  "omah-lay": { anchor: "start", dx: 12, dy: 10 },
  // 17 Dec 2026: her Central America Diamond ("Santa", CFC) moved her dot to 48
  // plaques in 14 countries, one country short of CKay, whose name ran into her
  // figures. dy 2 → −6 lifts them 5.5px clear at every width.
  "ayra-starr": { anchor: "start", dx: 12, dy: -6 },
  // 25 Sep 2026: Kizz Daniel, Ruger and Tiwa Savage land in the bottom-left
  // corner with Olamide and Black Sherif — five careers within three countries
  // and 60 plaques, where the y scale gives them about 50px. (Oxlade, the
  // fourth to join, sits apart at twelve countries — see his own entry.)
  //
  // 7 Oct 2026 (V-afrobeats-03, option b): at 11px type that does not scale,
  // in a plot 1,038px wide at 1240 (1,158 from 1366), the corner has less room
  // than the 25 Sep placements were measured in, and they overlapped. Re-placed
  // by measuring every label box in Space Mono at every width from 1240 to 1920
  // (Chrome's own boxes: 6.73px advance, 12px above the baseline, 4 below), so
  // that no label box touches another, a dot or a rule:
  //   Kizz Daniel and Ruger stay beside their dots (Kizz up 4px, Ruger right 2
  //   and down 7 — far enough under Kizz's figures that at 1240, where "36 · 3"
  //   ends 2px short of "Ruger", the two do not read as one line), with
  //   Asake's label lifted over Kizz's name;
  //   Black Sherif's hairline now runs up-left, past Seyi Vibez's dot on the
  //   axis side, to a label over Seyi's — Seyi's dot sits straight above his;
  //   Olamide and Tiwa Savage are boxed in (Kizz Daniel's label to the right,
  //   Black Sherif's hairline to the left, Seyi Vibez's label above), so both
  //   go up past the end of Seyi's label on hairlines that fan apart: Olamide's
  //   to the foot of a right-aligned label, Tiwa Savage's to a one-line label
  //   beyond it, as hers was before.
  olamide: { anchor: "start", dx: 12, dy: -14 },
  "kizz-daniel": { anchor: "start", dx: 12, dy: -10 },
  "black-sherif": { anchor: "start", dx: 12, dy: -2 },
  ruger: { anchor: "start", dx: 20, dy: -5 },
  "tiwa-savage": { anchor: "start", dx: 12, dy: 0 },
  // BNXN, Fireboy DML and Victony share a country count: three dots within
  // 32px (36px from 1366), Omah Lay's dot three countries to the right and the
  // axis 19px under Victony's. At 11px their labels fit only as a stack up the
  // right of the column, top to bottom in the dots' own order — and a stack
  // cannot set each label beside its own dot: Fireboy DML's dot is 9px above
  // Victony's, so a label beside one is beside the other. So each label is
  // tied to its dot by a short hairline, and Victony's runs on one line, as
  // Tiwa Savage's does, which lets Fireboy DML's figures sit level with his
  // dot. (Stacked without hairlines, "Fireboy DML" read as the name of BNXN's
  // dot — the review of 7 Oct 2026.)
  bnxn: { anchor: "start", dx: 20, dy: -19, leader: [5, -5, 17, -15] },
  "fireboy-dml": { anchor: "start", dx: 20, dy: -10, leader: [7, -3, 17, -7] },
  victony: { anchor: "start", dx: 20, dy: 12, inline: true, leader: [7, 3, 17, 8] },
  // 26 Sep 2026: Portugal took Oxlade to twelve countries, Ayra Starr's count,
  // so his dot sits straight under hers (x 600.8; y 265.6 against 239.6). On
  // the fallback his name's ascenders (y ≈ 251.6–259.6) cut into her figures
  // line (y ≈ 247.6–254.6) across the same x span. Hung left, both his lines
  // sit in open space (x ≈ 544–587), 8px clear of her dot.
  // 7 Oct 2026: 5px nearer his dot and 1 up, so at 1240 his name clears Omah
  // Lay's figures and his figures clear the axis.
  oxlade: { anchor: "end", dx: -9, dy: -7 },
  // 23 Dec 2026: five join. ODUMODUBLVCK (43 plaques, one country) stands on
  // Seyi Vibez's line between Seyi's dot and Black Sherif's, with Olamide's
  // label to the right: the free band is above Olamide's, so a hairline leads up
  // to it. Adekunle Gold hangs below the same column on a hairline. MOLIY and
  // Amaarae share a country count three plaques apart: MOLIY keeps the two lines
  // beside its dot, and Amaarae's stand to the left, on a hairline, in the gap
  // before Mr Eazi's column; Mr Eazi's one line drops below on a hairline. Measured
  // like the rest: every label box at every plot width from 1,038 to 1,158.
  odumodublvck: { anchor: "start", dx: 12, dy: -65, leader: [2, -8, 9, -53] },
  "adekunle-gold": { anchor: "start", dx: 20, dy: 44, leader: [7, 5, 17, 32] },
  moliy: { anchor: "start", dx: 20, dy: 12, inline: true, leader: [7, 3, 17, 8] },
  amaarae: { anchor: "end", dx: -36, dy: 12, leader: [-8, 1, -33, 4] },
  "mr-eazi": { anchor: "start", dx: 15, dy: 31, inline: true, leader: [4, 7, 12, 23] },
  // 31 Dec 2026: four join. Fuse ODG's dot lands in MOLIY's and Amaarae's column
  // (seven countries), 6.5px above MOLIY's, between Victony's label and Mr Eazi's:
  // Fuse ODG's one line takes the place beside his dot, and MOLIY's drops to one
  // line under it, tied by a hairline, since Amaarae's dot sits level with it.
  // Fally Ipupa's dot (one country) lands 22px under Adekunle Gold's, on his
  // hairline: that hairline now passes right of Fally Ipupa's dot to a label set
  // 6px further right, and Fally Ipupa's one line hangs below it on a hairline of
  // its own. Master KG sits beside his dot, 6px under Oxlade's; Libianca keeps the
  // fallback. Measured like the rest, at every plot width from 1,038 to 1,158.
  "fuse-odg": { anchor: "start", dx: 9, dy: 0, inline: true },
  "fally-ipupa": { anchor: "start", dx: -29, dy: 54, inline: true, leader: [-3, 7, -11, 39] },
  "master-kg": { anchor: "start", dx: 9, dy: 4 },
};

const FALLBACK: Place = { anchor: "start", dx: 14, dy: -6 };

/**
 * The key, read off the plot (J5-4 (d)): the quadrants split at half the
 * country domain and half the plot's height, each named by the dots that fall
 * in it. It was typed — "(Seyi Vibez)", "(Burna Boy, Wizkid)" — and a typed
 * name stays put when a dot moves.
 */
export function hubKey(dots: ScatterDot[]): { deep: string | null; both: string[]; wide: string | null } {
  const xDomain = countryDomain(Math.max(0, ...dots.map((d) => d.countries)));
  const pDomain = plaqueDomain(Math.max(0, ...dots.map((d) => d.plaques)));
  const high = (d: ScatterDot) => Math.sqrt(d.plaques / pDomain) >= 0.5;
  const right = (d: ScatterDot) => d.countries >= xDomain / 2;
  const byDepth = [...dots].sort((a, b) => b.plaques - a.plaques || a.name.localeCompare(b.name, "en"));
  const deep = byDepth.find((d) => high(d) && !right(d)) ?? null;
  const both = byDepth.filter((d) => high(d) && right(d));
  const wide = [...dots].filter((d) => !high(d) && right(d)).sort((a, b) => b.countries - a.countries || b.plaques - a.plaques)[0] ?? null;
  return { deep: deep?.name ?? null, both: both.map((d) => d.name), wide: wide?.name ?? null };
}

const andList = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}` : (xs[0] ?? ""));

export default function HubScatter({ dots }: { dots: ScatterDot[] }) {
  // Descending plaques, so the reading order of the labels matches the board's.
  const plotted = [...dots].sort((a, b) => b.plaques - a.plaques);
  const maxPlaques = plotted[0]?.plaques ?? 0;
  const Y = yScale(plaqueDomain(maxPlaques));
  const X = xScale(countryDomain(Math.max(0, ...plotted.map((d) => d.countries))));
  const yTicks = sqrtTicks(maxPlaques);
  const key = hubKey(plotted);

  return (
    <section className={styles.wrap} aria-labelledby="shape">
      <div className={styles.head}>
        <h2 id="shape" className={styles.h2}>The shape of the field</h2>
        <span className={styles.kicker}>countries wide × certifications deep · every dot verified</span>
      </div>

      <div className={styles.plot}>
        {/* The frame holds the design's 1280×330 proportions (hubScatter.module.css);
            the svg fills it, so its height never rests on the svg's own sizing. */}
        <div className={styles.frame}>
          <svg
            className={styles.svg}
            role="img"
            aria-label={
              `Scatter plot of certifications against countries certified in. ` +
              plotted
                .map(
                  (d) =>
                    `${d.name}, ${d.plaques} certifications across ${d.countries} ${d.countries === 1 ? "country" : "countries"}`
                )
                .join(". ") + "."
            }
          >
            {/* Vertical gridlines only, and near-invisible — the axis rule carries
                the structure, these just give the eye somewhere to measure from.
                Each count hangs 18px under the axis rule, the design's 298 − 280. */}
            {GRID_X.map((g) => (
              <g key={g}>
                <line x1={pctX(X(g))} y1={pctY(AXIS_Y)} x2={pctX(X(g))} y2={pctY(TOP_Y)} stroke="color-mix(in srgb, var(--text) 5%, transparent)" strokeWidth="1" />
                <text
                  x={pctX(X(g))}
                  y={pctY(AXIS_Y)}
                  dy={18}
                  textAnchor="middle"
                  fontFamily="var(--font-mono), monospace"
                  fontSize={TYPE}
                  fill="var(--text-muted)"
                >
                  {g}
                </text>
              </g>
            ))}

            {/* The √ ticks (sqrtTicks, from the deepest dot): a gridline each,
                as faint as the vertical ones, and the value 8px left of the
                y rule. */}
            {yTicks.map((t) => (
              <g key={`y${t}`}>
                <line x1={pctX(70)} y1={pctY(Y(t))} x2={pctX(1240)} y2={pctY(Y(t))} stroke="color-mix(in srgb, var(--text) 5%, transparent)" strokeWidth="1" />
                <text
                  x={pctX(70)}
                  dx={-8}
                  y={pctY(Y(t))}
                  dy={4}
                  textAnchor="end"
                  fontFamily="var(--font-mono), monospace"
                  fontSize={TYPE}
                  fill="var(--text-muted)"
                >
                  {t}
                </text>
              </g>
            ))}

            <line x1={pctX(70)} y1={pctY(AXIS_Y)} x2={pctX(1240)} y2={pctY(AXIS_Y)} stroke="color-mix(in srgb, var(--text) 30%, transparent)" strokeWidth="1" />
            <line x1={pctX(70)} y1={pctY(TOP_Y)} x2={pctX(70)} y2={pctY(AXIS_Y)} stroke="color-mix(in srgb, var(--text) 30%, transparent)" strokeWidth="1" />

            {/* The axis titles, at the design's offsets from the rules they name:
                the y title 6px right of the y rule and 10px under its top (it read
                PLAQUES until 8 Oct 2026, design review B-10, and names its
                square-root scale since J5-4, fix 102); COUNTRIES under the x
                rule's right end, 35px down where the design had 32, so at 11px
                it clears the "25" count above it at 1240. */}
            <text x={pctX(1240)} y={pctY(AXIS_Y)} dy={35} textAnchor="end" fontFamily="var(--font-mono), monospace" fontSize={TYPE} fill="var(--text-muted)" letterSpacing="1">
              COUNTRIES →
            </text>
            <text x={pctX(70)} dx={6} y={pctY(TOP_Y)} dy={10} fontFamily="var(--font-mono), monospace" fontSize={TYPE} fill="var(--text-muted)" letterSpacing="1">
              CERTIFICATIONS, SQUARE-ROOT SCALE ↑
            </text>

            {plotted.map((d) => {
              const p = PLACE[d.slug] ?? FALLBACK;
              return (
                // The dot's own pixel space, anchored at its fraction of the plot.
                <svg key={d.slug} x={pctX(X(d.countries))} y={pctY(Y(d.plaques))} overflow="visible">
                  <g>
                    {p.leader && (
                      <line
                        x1={p.leader[0]}
                        y1={p.leader[1]}
                        x2={p.leader[2]}
                        y2={p.leader[3]}
                        stroke="color-mix(in srgb, var(--text) 30%, transparent)"
                        strokeWidth="1"
                      />
                    )}
                    <circle
                      cx={0}
                      cy={0}
                      r={d.anchor ? 8 : 6}
                      fill={d.anchor ? "var(--gold)" : "color-mix(in srgb, var(--bg-soft) 90%, transparent)"}
                      stroke={d.anchor ? "var(--gold-bright-ink)" : "color-mix(in srgb, var(--text) 55%, transparent)"}
                      strokeWidth="1.5"
                    />
                    {/* Burna's name sets in caps, in ink: his dot is the gold
                        mark among the others, and his name stays ink (N4; Job 0
                        gold budget, J0-1, 8 Oct 2026). There is no
                        text-transform in SVG, so the casing is the data's. */}
                    <text
                      x={p.dx}
                      y={p.dy}
                      textAnchor={p.anchor}
                      fontFamily="var(--font-mono), monospace"
                      fontSize={TYPE}
                      fill="var(--text)"
                    >
                      {d.anchor ? d.name.toUpperCase() : d.name}
                      {p.inline && (
                        <tspan dx={7} fontSize={TYPE} fill="var(--text-muted)">
                          {d.plaques} · {d.countries}
                        </tspan>
                      )}
                    </text>
                    {!p.inline && (
                      <text
                        x={p.dx}
                        y={p.dy + 13}
                        textAnchor={p.anchor}
                        fontFamily="var(--font-mono), monospace"
                        fontSize={TYPE}
                        fill="var(--text-muted)"
                      >
                        {d.plaques} · {d.countries}
                      </text>
                    )}
                  </g>
                </svg>
              );
            })}
          </svg>
        </div>

        <div className={styles.legend}>
          <span className={styles.key}>
            <span className={`${styles.dot} ${styles.dotAnchor}`} aria-hidden="true" />
            Burna Boy — this site
          </span>
          <span className={styles.key}>
            <span className={styles.dot} aria-hidden="true" />
            The field
          </span>
          <span className={styles.read}>
            {[
              key.wide ? `Bottom-right = wide & shallow (${key.wide})` : null,
              key.deep ? `top-left = deep at home (${key.deep})` : null,
              key.both.length ? `top-right = both (${andList(key.both)})` : null,
            ]
              .filter(Boolean)
              .join(" · ")}
          </span>
        </div>
      </div>
    </section>
  );
}
