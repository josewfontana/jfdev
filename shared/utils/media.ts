/**
 * Replaceable media slots. Leave `src` empty until the file exists under `public/`.
 * Project covers live in each case study's frontmatter (`cover` + `imageSlot`).
 */
export const FOUNDER_PHOTO = {
  src: '/images/founder/jose-fontana.jpg',
  /** Path under `public/` where the portrait should be saved. */
  slotPath: '/images/founder/jose-fontana.jpg',
} as const
