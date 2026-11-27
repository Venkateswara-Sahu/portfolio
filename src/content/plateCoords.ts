export interface NormalizedPoint {
  x: number;
  y: number;
}

export interface PlateAsset {
  slug: string;
  assembled: string;
  exploded: string;
  width: number;
  height: number;
  /**
   * Normalized [0..1] entry/exit coordinates where the painted crimson line
   * projects onto the plate boundary, ordered top-to-bottom (start.y <= end.y)
   * for vertical scroll-scrubbed Red Thread continuity.
   */
  redLine: {
    start: NormalizedPoint;
    end: NormalizedPoint;
  };
  /**
   * Exact normalized [0..1] tip pixels of the painted crimson line inside the
   * assembled plate (ordered top-to-bottom), useful when connecting directly
   * into the painted stroke.
   */
  redLinePainted: {
    start: NormalizedPoint;
    end: NormalizedPoint;
  };
}

export const PLATE_ASSETS: Record<string, PlateAsset> = {
  f1insightai: {
    slug: "f1insightai",
    assembled: "/plates/f1insightai.jpg",
    exploded: "/plates/f1insightai-exploded.jpg",
    width: 1200,
    height: 896,
    redLine: {
      start: { x: 1.0, y: 0.2117 },
      end: { x: 0.0, y: 0.9555 },
    },
    redLinePainted: {
      start: { x: 0.9633, y: 0.2388 },
      end: { x: 0.2175, y: 0.7857 },
    },
  },
  vigil: {
    slug: "vigil",
    assembled: "/plates/vigil.jpg",
    exploded: "/plates/vigil-exploded.jpg",
    width: 1200,
    height: 896,
    redLine: {
      start: { x: 1.0, y: 0.2161 },
      end: { x: 0.0317, y: 1.0 },
    },
    redLinePainted: {
      start: { x: 0.9467, y: 0.26 },
      end: { x: 0.3358, y: 0.7533 },
    },
  },
  "table-review": {
    slug: "table-review",
    assembled: "/plates/table-review.jpg",
    exploded: "/plates/table-review-exploded.jpg",
    width: 1200,
    height: 896,
    redLine: {
      start: { x: 1.0, y: 0.2354 },
      end: { x: 0.022, y: 1.0 },
    },
    redLinePainted: {
      start: { x: 0.7467, y: 0.433 },
      end: { x: 0.7075, y: 0.4654 },
    },
  },
  "pid-intelligence": {
    slug: "pid-intelligence",
    assembled: "/plates/pid-intelligence.jpg",
    exploded: "/plates/pid-intelligence-exploded.jpg",
    width: 1200,
    height: 896,
    redLine: {
      start: { x: 0.0, y: 0.272 },
      end: { x: 0.7891, y: 1.0 },
    },
    redLinePainted: {
      start: { x: 0.545, y: 0.4877 },
      end: { x: 0.6367, y: 0.8594 },
    },
  },
  "ctr-predictor": {
    slug: "ctr-predictor",
    assembled: "/plates/ctr-predictor.jpg",
    exploded: "/plates/ctr-predictor-exploded.jpg",
    width: 1200,
    height: 896,
    redLine: {
      start: { x: 0.0, y: 0.3313 },
      end: { x: 1.0, y: 0.6471 },
    },
    redLinePainted: {
      start: { x: 0.2875, y: 0.4208 },
      end: { x: 0.8475, y: 0.6004 },
    },
  },
};

export const MEDIA_DIMS = {
  portrait: {
    src: "/portrait.jpg",
    width: 3072,
    height: 4096,
  },
  portraitCutout: {
    src: "/portrait-cutout.png",
    width: 1200,
    height: 1600,
  },
  portraitScreentone: {
    src: "/portrait-screentone.png",
    width: 1200,
    height: 1600,
  },
  paperFiber: {
    src: "/textures/paper-fiber.png",
    width: 512,
    height: 512,
  },
  f1insightResults: {
    src: "/projects/f1insight-results.png",
    width: 1920,
    height: 1080,
  },
  plantPid: {
    src: "/projects/plant-pid.png",
    width: 650,
    height: 394,
  },
} as const;

export type MediaAssetKey = keyof typeof MEDIA_DIMS;
