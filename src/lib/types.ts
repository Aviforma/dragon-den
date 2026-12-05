/** Fields only the shop admin can edit. Matches the `dragons` table. */
export type DragonStatus = "available" | "adopted";

export interface Palette {
  /** Name and headings. */
  primary: string;
  /** Favorite snack and personality lines. */
  secondary: string;
  /** Description and body text. */
  detail: string;
}

export interface Dragon {
  slug: string;
  name: string;
  favoriteSnack: string;
  /** Short line shown on gallery cards, e.g. "Shy, brave when it counts". */
  personality: string;
  /** 3 to 5 sentences. */
  description: string;
  portraitUrl: string | null;
  secondPhotoUrl: string | null;
  palette: Palette;
  status: DragonStatus;
  etsyUrl: string | null;
}

/** Owner-editable, moderated content. Only approved content is ever loaded for public pages. */
export interface OwnerPhoto {
  id: string;
  url: string | null;
  caption: string | null;
}

export interface OwnerProfile {
  /** Public display name only. Never a real name, email or phone. */
  displayName: string;
  bio: string;
  photos: OwnerPhoto[];
}

export interface DragonWithOwner extends Dragon {
  owner: OwnerProfile | null;
}

export const MAX_OWNER_PHOTOS = 20;
/** Largest owner photo upload, in bytes (10 MB). */
export const MAX_OWNER_PHOTO_BYTES = 10 * 1024 * 1024;
