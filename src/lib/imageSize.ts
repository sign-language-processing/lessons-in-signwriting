import sizes from "../content/image-sizes.generated.json";

const SIZES = sizes as Record<string, number[]>;

/**
 * Intrinsic width/height attributes for a root-relative `/figures/…` image, so
 * a lazily loaded image reserves its box. Unknown paths get no dimensions.
 */
export function imageSize(path: string | undefined): { width?: number; height?: number } {
  const size = path ? SIZES[path] : undefined;
  return size ? { width: size[0], height: size[1] } : {};
}
