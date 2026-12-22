// Loaded with `node --import` ahead of scripts/build-live-charts.mjs by
// tests/liveChartsOneArtist.test.ts, so the job runs whole and reads nothing
// from the network. LIVE_CHARTS_STUB is JSON: slug -> the number of placements
// that artist's page holds, or "offline" (the connection drops), or "missing"
// (the page answers 404).
import { LIVE_ARTISTS } from "../../scripts/live-artists.mjs";

const plan = JSON.parse(process.env.LIVE_CHARTS_STUB);
const bySource = new Map(Object.keys(plan).map((slug) => [LIVE_ARTISTS[slug].source, slug]));
const page = (body, status = 200) => new Response(body, { status });

/** An artist page with one song, on `count` of Spotify's country charts. */
function artistPage(count) {
  const letters = "abcdefghijklmnopqrstuvwxyz";
  const rows = Array.from({ length: count }, (_, i) => {
    const code = letters[Math.floor(i / 26)] + letters[i % 26];
    return `<a href="https://kworb.net/spotify/country/${code}_daily.html">#${i + 1} Country ${code}</a> <span>(=)</span><br>`;
  });
  return `<table><tr><td><div class="wrap"><b>Test Song</b></div><div class="spo">Spotify:<br>${rows.join("")}</div></td></tr></table>`;
}

globalThis.fetch = async (input) => {
  const url = String(input);
  const slug = bySource.get(url);
  if (slug) {
    const answer = plan[slug];
    if (answer === "offline") throw new TypeError("fetch failed");
    if (answer === "missing") return page("Not found", 404);
    return page(artistPage(answer));
  }
  // One country chart each for the two sweeps, holding one row for every artist.
  const row = (who, i) => `<tr><td>${i + 1}</td><td>=</td><td>${who} - Test Song</td></tr>`;
  const rows = Object.keys(plan).map((s, i) => row(LIVE_ARTISTS[s].name, i)).join("");
  if (url === "https://kworb.net/charts/") return page('<a href="/charts/deezer/ng.html">Nigeria</a>');
  if (url === "https://kworb.net/charts/deezer/ng.html") return page(`<title>Deezer Top Songs - Nigeria</title><table>${rows}</table>`);
  if (url === "https://kworb.net/youtube/insights/") return page('<a href="ng.html">Nigeria</a>');
  if (url === "https://kworb.net/youtube/insights/ng.html") return page(`<title>YouTube Weekly Chart - Nigeria</title><table>${rows}</table>`);
  if (url.startsWith("https://api.deezer.com/")) return page(JSON.stringify({ data: [] }));
  throw new Error(`the stub was asked for ${url}`);
};
