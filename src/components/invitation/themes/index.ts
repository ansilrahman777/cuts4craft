import type { ThemeId } from "@/lib/templates";
import type { ThemeSpec } from "./shared";
import { royal } from "./royal";
import { floral } from "./floral";
import { editorial } from "./editorial";
import { arabesque } from "./arabesque";
import { kasavu } from "./kasavu";
import { celestial } from "./celestial";
import { confetti } from "./confetti";
import { arch } from "./arch";
import { cinematic } from "./cinematic";
import { mughal } from "./mughal";
import { scrapbook } from "./scrapbook";
import { noor } from "./noor";

export const themes: Record<ThemeId, ThemeSpec> = {
  royal,
  floral,
  editorial,
  arabesque,
  kasavu,
  celestial,
  confetti,
  arch,
  cinematic,
  mughal,
  scrapbook,
  noor,
};

export { themeStyle, CoverMotionProvider } from "./shared";
export type { ThemeSpec } from "./shared";
