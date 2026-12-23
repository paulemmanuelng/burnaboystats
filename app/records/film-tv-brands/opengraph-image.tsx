import { ogImage, ogVersions, size, contentType } from "../../lib/og-image";
import { brands, onScreenCount } from "../../data/filmTvBrands";

export { size, contentType };
export const alt = "Burna Boy Films, TV & Brand Deals — Every One Sourced";

const card = {
  kicker: "Off stage",
  title: "Film, TV & Brands",
  sub: `${onScreenCount} appearances and ${brands.length} brands, each with its source`,
};

// Versioned by the card's own contents, so the link preview follows the data.
export const generateImageMetadata = () => ogVersions(card, alt);

export default function Image() {
  return ogImage(card);
}
