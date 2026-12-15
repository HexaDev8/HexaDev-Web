/**
 * Image-sequence configuration for the scroll-driven hero laptop animation.
 * Frames are extracted from Hero.mp4 (1920x1080 @ 24fps, 4s) and downscaled to 1280px WebP.
 * Subject metrics describe where the laptop sits inside each source frame so the
 * renderer can frame it perfectly on portrait mobile screens.
 */
export const HERO_FRAME_SEQUENCE = {
  frameCount: 96,
  getFrameSrc: (index: number) =>
    `/hero-frames/frame_${String(index + 1).padStart(3, "0")}.webp`,
  /** Fraction of frame width occupied by the open laptop (≈ 18.5% → 81.5%). */
  subjectWidthRatio: 0.63,
  /** Vertical center of the laptop as a fraction of frame height. */
  subjectCenterY: 0.52,
} as const;

export type FrameSequenceConfig = typeof HERO_FRAME_SEQUENCE;
