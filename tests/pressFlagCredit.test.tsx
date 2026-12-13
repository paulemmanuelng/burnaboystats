import { render } from "@testing-library/react";
import { existsSync, readFileSync } from "node:fs";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), prefetch: vi.fn(), replace: vi.fn(), back: vi.fn() }),
  usePathname: () => "/press",
  notFound: () => {
    throw new Error("notFound()");
  },
}));
vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import PressPage from "../app/press/page";

/**
 * Twemoji's credit on /press (Paul, 12 Dec 2026). On a computer that draws no
 * flags of its own, FlagEmojiPolyfill swaps in Twemoji's flags, and Twemoji's
 * licence, CC BY 4.0, asks for a credit and a link to the licence. /press
 * renders two trees, the phone screen and the desktop column (.desktopOnly),
 * so the credit is held in both: a line in one layout is a credit half the
 * readers never see.
 */
const CREDIT =
  "On computers with no flag pictures of their own, the flags on this site are Twemoji, by Twitter, Inc. and other contributors, used under CC BY 4.0, from TalkJS's flags-only font.";

describe("/press credits Twemoji for the flags", () => {
  it("in both layouts, with the project and the licence linked", () => {
    const { container } = render(<PressPage />);
    const desktop = container.querySelector('[class*="desktopOnly"]') as HTMLElement;
    const credits = [...container.querySelectorAll("p")].filter(
      (p) => p.textContent?.replace(/\s+/g, " ").trim() === CREDIT,
    );
    expect(credits).toHaveLength(2);
    expect(credits.filter((p) => desktop.contains(p))).toHaveLength(1);
    for (const p of credits)
      expect([...p.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([
        "https://github.com/twitter/twemoji",
        "https://creativecommons.org/licenses/by/4.0/",
      ]);
  });

  it("only while the site serves Twemoji's flag font: if the font goes, so does the credit", () => {
    expect(existsSync("public/fonts/TwemojiCountryFlags.woff2")).toBe(true);
    expect(readFileSync("app/components/FlagEmojiPolyfill.tsx", "utf8")).toContain('"/fonts/TwemojiCountryFlags.woff2"');
  });
});
