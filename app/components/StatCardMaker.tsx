"use client"; // interactive picker + ratio toggle + Download (blob)

import { useEffect, useRef, useState } from "react";
import Link from "./SiteLink";
import styles from "./StatCardMaker.module.css";
import { track } from "../lib/analytics";
import { CARD_SIZES, statCardFile, statCardPreview, type CardRatio } from "../lib/cardSizes";
import { saveCard } from "../lib/saveCard";
import { BLANK_PIXEL } from "../lib/blankPixel";

/**
 * The stat-card builder, from designs/desktop/Share.dc.html and mobile
 * screen 24.
 *
 * The preview is an <img> pointed at the same `/stat-card` route the download
 * fetches — the same drawing, asked for at ?w=720 as a WebP — so what you see
 * is the file you get, and there is no second, DOM-based renderer that could
 * drift from the PNG. It also means a card can be linked to directly.
 *
 * Only lightweight choices reach the client; the figures live on the server
 * behind that route.
 */

export type CardChoice = {
  id: string;
  chip: string;
  /** The headline figure — the caption and alt text lead with it, so a card
   *  never shares as "certifications across 26 countries" with no number. */
  value: string;
  label: string;
  detail: string;
  source: string;
  href: string;
};

const RATIOS: { key: CardRatio; label: string }[] = [
  { key: "square", label: "Square" },
  { key: "story", label: "Story" },
];

export default function StatCardMaker({
  cards,
  verified,
  origin,
}: {
  cards: CardChoice[];
  verified: string;
  /** The canonical origin. The shared link is the chosen stat's own page —
   *  origin + card.href (or card.href itself, where that page moved to FaveIQ) —
   *  never /share itself and never a ?stat= query, which
   *  would bring back Search Console's alternate-page duplicates (C-14, Paul,
   *  24 Sep 2026). */
  origin: string;
}) {
  const [id, setId] = useState(cards[0]?.id ?? "");
  const [ratio, setRatio] = useState<CardRatio>("square");
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  // Bumped by Retry so the <img> re-requests a URL the browser just marked bad.
  const [attempt, setAttempt] = useState(0);
  const [downloading, setDownloading] = useState(false);
  const cardRef = useRef<HTMLImageElement>(null);

  // A preview that finished before hydration never reached onLoad (React
  // does not replay it) and stayed dimmed at 35%: production's did on one of
  // two cold desktop loads on 23 Sep 2026. Gating the phone's PNG out lets
  // this card finish sooner, so the race would be lost more often. The phone
  // screen carries the same guard (MobileStatCards.tsx).
  useEffect(() => {
    const img = cardRef.current;
    if (img?.complete) img.dispatchEvent(new Event(img.naturalWidth > 0 ? "load" : "error"));
  }, []);

  const card = cards.find((c) => c.id === id) ?? cards[0];
  // The preview is a 720px WebP of the same drawing; the full PNG is fetched
  // only by the save below (lib/cardSizes.ts, design review C-05).
  const src = statCardPreview(id, ratio, attempt);
  const file = statCardFile(id, ratio);
  const size = CARD_SIZES[ratio];
  const shareText = `Burna Boy — ${card.value} ${card.label}. ${card.source}.`;
  // A card whose page moved to FaveIQ (app/lib/faveiqMove.ts) carries that page's own address: shared as it is.
  const shareUrl = /^https:\/\//.test(card.href) ? card.href : `${origin}${card.href}`;

  function select(next: string) {
    if (next === id) return;
    setLoading(true);
    setFailed(false);
    setId(next);
  }

  function selectRatio(next: CardRatio) {
    if (next === ratio) return;
    setLoading(true);
    setFailed(false);
    setRatio(next);
  }

  function retry() {
    setLoading(true);
    setFailed(false);
    setAttempt((n) => n + 1);
  }

  async function download() {
    setDownloading(true);
    track("stat_card_download", { stat: id, ratio });
    // Shared with the mobile screen: the same synchronous revoke truncated
    // downloads here too. See app/lib/saveCard.ts.
    // preferDownload: the button says "Download PNG", and desktop Chrome, Edge
    // and Safari can share files, so a share-first save opened the OS share
    // sheet here and downloaded nothing. The phone screen keeps the sheet and
    // labels it "Save or share ↓".
    await saveCard(file, `burna-boy-${id}-${ratio}.png`, undefined, { preferDownload: true });
    setDownloading(false);
  }

  return (
    <>
      <section className={`${styles.wrap} ${styles.pickerPad}`}>
        <div className={styles.picker} role="group" aria-label="Choose a record">
          <span className={styles.pickerLabel}>Pick a record</span>
          {cards.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`${styles.chip} ${c.id === id ? styles.chipOn : ""}`}
              aria-pressed={c.id === id}
              onClick={() => select(c.id)}
            >
              {c.chip}
            </button>
          ))}
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.mainPad}`}>
        <div className={styles.split}>
          <div>
            <div className={styles.previewHead}>
              <span className={styles.previewLabel}>
                Preview · {size.width}×{size.height}
              </span>
            </div>

            <div className={styles.stage}>
              {/* Gated to this layout, as the phone screen's preview is:
                  both sit in every /share document, and an eager <img> is
                  fetched even under display:none. A desktop paid for the
                  phone's 856 KB story before its own 767 KB square, and a
                  phone for this square beside its story (curl, 23 Sep 2026).
                  The hidden layout now gets the 1x1. display:contents keeps
                  the <img> the stage's flex item, so it centres as before. */}
              <picture style={{ display: "contents" }}>
                <source media="(min-width: 901px)" srcSet={src} />
                <img
                  ref={cardRef}
                  className={`${styles.card} ${
                    ratio === "story" ? styles.cardStory : styles.cardSquare
                  } ${loading ? styles.cardLoading : ""}`}
                  src={BLANK_PIXEL}
                  fetchPriority="high"
                  alt={`Stat card: ${card.value} ${card.label}`}
                  width={size.width}
                  height={size.height}
                  onLoad={(e) => {
                    // At 900px and below this is the 1x1 standing in for the
                    // card: it must not clear the loading state or warm a
                    // card nobody can see.
                    if (e.currentTarget.currentSrc.startsWith("data:")) return;
                    setLoading(false);
                    // Warm the other shape of this card, so flipping the ratio
                    // is instant instead of a fresh server render. The route is
                    // cacheable now, so this costs one background request.
                    const other = ratio === "square" ? "story" : "square";
                    new window.Image().src = statCardPreview(id, other);
                  }}
                  onError={() => {
                    // Without this, a failed render left the preview dimmed at
                    // 35% forever with no way out.
                    setLoading(false);
                    setFailed(true);
                  }}
                />
              </picture>
              {failed && (
                <div className={`${styles.failed} photoTile`} role="alert">
                  <span>The preview didn&apos;t render.</span>
                  <button type="button" className={styles.retry} onClick={retry}>
                    Try again
                  </button>
                </div>
              )}
            </div>

            <p className={styles.note}>
              Downloads render at {size.width}×{size.height}, and every card carries its
              source line — so a screenshot can always be traced back to the chart body
              behind it.
            </p>
          </div>

          {/* The right column, in fix 132's order: "Behind this number" with
              Square/Story beside it, then the actions, then the card's own
              provenance as built, then By the numbers as a text link. The
              actions sit here so Download is above the fold (J6-2, fix 121). */}
          <div className={styles.aside}>
            <div className={styles.asideHead}>
              <div className={styles.asideKicker}>Behind this number</div>
              <div className={styles.ratios} role="group" aria-label="Card shape">
                {RATIOS.map((r) => (
                  <button
                    key={r.key}
                    type="button"
                    aria-pressed={ratio === r.key}
                    className={`${styles.ratio} ${ratio === r.key ? styles.ratioOn : ""}`}
                    onClick={() => selectRatio(r.key)}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.actions}>
              <button
                type="button"
                className={styles.primary}
                onClick={download}
                disabled={downloading}
              >
                {downloading ? "Preparing…" : "Download PNG ↓"}
              </button>
              <a
                className={styles.secondary}
                href={`https://x.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Post on X ↗
              </a>
              <a
                className={styles.secondary}
                href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp ↗
              </a>
            </div>
            <h2 className={styles.asideH}>{card.label}</h2>
            <p className={styles.asideP}>{card.detail}</p>
            <div className={styles.meta}>
              <div className={styles.metaRow}>
                <span className={styles.metaLabel}>Source</span>
                <span className={styles.metaValue}>{card.source}</span>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaLabel}>Site updated</span>
                <span className={styles.metaValue}>{verified}</span>
              </div>
            </div>
            <Link href={card.href} className={styles.asideLink}>
              See the full record →
            </Link>
            <p className={styles.asideFoot}>
              Every figure links to the page that documents it. If one looks wrong,{" "}
              <Link href="/contact">send the primary source</Link> — corrections go up
              fast.
            </p>
            <Link href="/records/by-the-numbers" className={styles.asideNumbers}>
              By the numbers ↗
            </Link>
          </div>
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.pills}`}>
        <Link href="/" className="btn btnSecondary">← Home</Link>
        <Link href="/api" className="btn btnSecondary">Open data API ↗</Link>
      </section>
    </>
  );
}
