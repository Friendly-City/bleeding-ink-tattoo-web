/**
 * Portfolio pieces — verified real work from Isiah Jackson (@ibleedink_600),
 * authorized for site display 2026-08-19.
 *
 * Every entry's title, style, placement, and description matches the actual
 * cropped photograph stored in /public/images/portfolio/isiah/.
 */

import type { PortfolioPiece } from "@/types";

export const PORTFOLIO: PortfolioPiece[] = [
  {
    id: "isiah-nosferatu-forearm",
    title: "Nosferatu Horror Portrait",
    style: "Black & Grey",
    artist: "isiah-jackson",
    description:
      "Dark black-and-grey horror forearm portrait featuring Nosferatu with clawed hands and gothic castle detail below. Heavy contrast built to hold crisp detail as it heals.",
    placement: "Forearm",
    sizeInches: "5×9",
    imageUrl: "/images/portfolio/isiah/nosferatu-forearm.jpg",
    instagramUrl: "https://www.instagram.com/reel/DbwCcvsJfMp/",
    svgStyle: "skull",
    accent: "#8B0000",
  },
  {
    id: "isiah-mummies-upper-arm",
    title: "See No Evil Mummies",
    style: "Black & Grey",
    artist: "isiah-jackson",
    description:
      "Stacked wrapped mummy figures with smoke wisps and skull detail across the upper arm. Smooth greywash shading paired with bold dark framing.",
    placement: "Upper arm",
    sizeInches: "6×10",
    imageUrl: "/images/portfolio/isiah/mummies-upper-arm.jpg",
    instagramUrl: "https://www.instagram.com/reel/Dbwo6UrxaMd/",
    svgStyle: "skull",
    accent: "#8A8A8A",
  },
  {
    id: "isiah-rosary-lilies-forearm",
    title: "Lilies & Pink Rosary",
    style: "Color",
    artist: "isiah-jackson",
    description:
      "Delicate black-and-grey lilies intertwined with bright pink rosary beads wrapping down the forearm. Soft botanical shading contrasted with vibrant bead accents.",
    placement: "Forearm",
    sizeInches: "4×8",
    imageUrl: "/images/portfolio/isiah/rosary-lilies-forearm.jpg",
    instagramUrl: "https://www.instagram.com/reel/DboD1JlRD1X/",
    svgStyle: "rose",
    accent: "#E63946",
  },
  {
    id: "isiah-roses-forearm",
    title: "Crimson Roses & Heart Vine",
    style: "Color",
    artist: "isiah-jackson",
    description:
      "Two rich red-and-black roses connected by a flowing vine and top heart flourish along the forearm. Classic dark outlines with deep crimson petal shading.",
    placement: "Forearm",
    sizeInches: "4×7",
    imageUrl: "/images/portfolio/isiah/roses-forearm.jpg",
    instagramUrl: "https://www.instagram.com/reel/DbxUqMCxU5l/",
    svgStyle: "rose",
    accent: "#C0382B",
  },
  {
    id: "isiah-gothic-cathedral-arm",
    title: "Gothic Cathedral Spires",
    style: "Blackwork",
    artist: "isiah-jackson",
    description:
      "Intricate gothic cathedral silhouette with tall spire linework and arched stonework on the upper arm. Fine architectural needlework balanced with deep black fill.",
    placement: "Upper arm",
    sizeInches: "5×9",
    imageUrl: "/images/portfolio/isiah/gothic-cathedral-arm.jpg",
    instagramUrl: "https://www.instagram.com/reel/DbxWBsfx-R6/",
    svgStyle: "mountain",
    accent: "#F5F1E8",
  },
  {
    id: "isiah-bats-forearm",
    title: "Night Flight Bats",
    style: "Blackwork",
    artist: "isiah-jackson",
    description:
      "Dynamic cluster of bats soaring across atmospheric horizon shading on the forearm. Clean wing linework and soft textured sky detail.",
    placement: "Forearm",
    sizeInches: "4×8",
    imageUrl: "/images/portfolio/isiah/bats-forearm.jpg",
    instagramUrl: "https://www.instagram.com/reel/DcKnY34x1qH/",
    svgStyle: "moon",
    accent: "#C9A84C",
  },
  {
    id: "isiah-skull-hand-coverup",
    title: "Skull Hand Rework",
    style: "Coverup",
    artist: "isiah-jackson",
    description:
      "Heavy-handed geometric skull rework spanning the back of the hand. Deep saturated blacks and crisp negative-space teeth built to refresh and conceal worn ink.",
    placement: "Hand",
    sizeInches: "4×4",
    imageUrl: "/images/portfolio/isiah/skull-hand-piece.jpg",
    instagramUrl: "https://www.instagram.com/reel/Db14fmpxxBn/",
    svgStyle: "skull",
    accent: "#8B0000",
  },
];

export const PORTFOLIO_STYLES = Array.from(
  new Set(PORTFOLIO.map((p) => p.style))
).sort();

export const PORTFOLIO_ARTISTS = Array.from(
  new Set(PORTFOLIO.map((p) => p.artist))
);
