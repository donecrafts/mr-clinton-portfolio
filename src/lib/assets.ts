import { encodeAssetPath } from "@/lib/utils";

export const assets = {
  logo: (filename: string) => encodeAssetPath("logo", filename),
  /** Path relative to public/assets, e.g. assets.asset("menu-design", "flyer.jpg") */
  asset: (...pathParts: string[]) => encodeAssetPath("assets", ...pathParts),
};
