import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { spotifyLeadStreams, streamsShort, SPOTIFY_LEAD_STREAMS_READ_ON, SPOTIFY_LEAD_STREAMS_READ_ON_LONG } from "../app/data/africasBiggest";
import { pageFaqs } from "../app/records/africas-biggest/page";

/**
 * The 23 Dec 2026 re-read of ChartMasters' Spotify lead and feat streams, from
 * screenshots of each artist page (docs/sourcing/spotify-lead-streams-2026-12-23.md),
 * printed as the pages print them under Paul's ruling of 24 Dec 2026 ("use
 * chartmasters lead figures as they are now"). Seether and Soolking, above CKay
 * on kworb and on neither board before, joined on this read.
 */
const LEAD = readFileSync("docs/sourcing/spotify-lead-streams-2026-12-23.md", "utf8");
const READ: Record<string, [lead: string, feat: string]> = {
  "Burna Boy": ["10.1B", "1.6B"], Rema: ["6.8B", "346.2M"], Tems: ["6.4B", "304.8M"], Wizkid: ["5.9B", "6.5B"],
  Tyla: ["5.0B", "90.8M"], Asake: ["4.7B", "204.6M"], "Ayra Starr": ["4.3B", "220.5M"], Davido: ["3.8B", "608.3M"],
  Seether: ["3.7B", "NA"], "Omah Lay": ["3.6B", "375.8M"], Soolking: ["3.3B", "573.5M"], CKay: ["3.2B", "20.4M"],
};
const slug = (name: string) => name.toLowerCase().replace(/ /g, "-");
const faq = pageFaqs.find((f) => f.q === "Who is the most-streamed African artist on Spotify?")!;

describe("Africa's Biggest: Spotify lead and feat streams, re-read on ChartMasters on 23 Dec", () => {
  it("the whole list is the 23 Dec reading, as the doc records it", () => {
    expect(SPOTIFY_LEAD_STREAMS_READ_ON).toBe("2026-12-23");
    expect(spotifyLeadStreams.map((r) => r.name)).toEqual(Object.keys(READ));
    for (const r of spotifyLeadStreams) {
      const [lead, feat] = READ[r.name];
      expect(streamsShort(r.lead), r.name).toBe(lead);
      expect(feat === "NA" ? r.feat === 0 : streamsShort(r.feat) === feat, r.name).toBe(true);
      expect(LEAD, r.name).toContain(`| ${slug(r.name)} | ${lead.toLowerCase()} | ${feat === "NA" ? "NA" : feat.toLowerCase()} |`);
    }
  });

  it("the list runs highest lead first; Fireboy DML, read below CKay, stays off it", () => {
    const leads = spotifyLeadStreams.map((r) => r.lead);
    expect([...leads].sort((a, b) => b - a)).toEqual(leads);
    expect(spotifyLeadStreams.some((r) => r.name === "Fireboy DML")).toBe(false);
    expect(LEAD).toContain("Fireboy DML is the nearest name below CKay: 2.8b / 100.0m (2.9b)");
  });

  it("the answer names the leader and the next two as ChartMasters counts lead streams, under its date", () => {
    expect(SPOTIFY_LEAD_STREAMS_READ_ON_LONG).toBe("23 December 2026");
    expect(faq.a).toContain("By lead streams, as ChartMasters files them, it is Burna Boy: 10.1B Spotify streams as a lead artist");
    expect(faq.a).toContain("ahead of Rema (6.8B) and Tems (6.4B) on ChartMasters' count, read 23 December 2026.");
    expect(faq.a).toContain("Wizkid's overall Spotify total is higher, because 6.5B of it comes from songs where Wizkid is the featured artist.");
  });

  it("negative control: the answer origin/main served on 23 Dec 2026 fails", () => {
    expect(faq.a).not.toContain("By lead credits (the artist's own songs, not features)");
    expect(faq.a).not.toContain("it is Burna Boy: 8.2B Spotify streams as a lead artist");
  });
});
