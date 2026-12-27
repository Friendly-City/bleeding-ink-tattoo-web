/**
 * Type definitions for artists, portfolio pieces, services, FAQ entries.
 */

export interface Artist {
  slug: string;
  name: string;
  role: string;
  instagram?: string;
  yearsTattooing?: number;
  specialties: string[];
  bio: string;
  joinedYear: number;
  photo?: string;
}

export interface PortfolioPiece {
  id: string;
  title: string;
  style: string;       // Black & Grey | Blackwork | Color | Coverup | Fine Line | Realism | Traditional
  artist: "isiah-jackson" | "courtney-fetzer";
  description: string;
  placement: string;    // Forearm, Upper arm, Hand, etc.
  sizeInches: string;   // e.g. "5×7", "6×8"
  imageUrl?: string;    // /images/portfolio/<artist>/<file>.jpg (preferred over svgStyle)
  instagramUrl?: string;
  svgStyle: "rose" | "skull" | "mountain" | "snake" | "compass" | "phoenix" | "moon" | "flame";
  accent: string;       // hex color for SVG fallback
}

export interface Service {
  slug: string;
  name: string;
  shortDescription: string;
  longDescription?: string;
  startingPrice?: string;
  duration?: string;
  image?: string;
  imageAlt?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}
