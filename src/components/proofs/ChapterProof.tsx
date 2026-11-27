"use client";

import type { ChapterSlug } from "@/content/chapters";
import { CrossFootLedger } from "./CrossFootLedger";
import { LangGraphPanelFlow } from "./LangGraphPanelFlow";
import { LeakDiff } from "./LeakDiff";
import { PidExhibit } from "./PidExhibit";
import { VigilNullGrid } from "./VigilNullGrid";

export interface ChapterProofProps {
  slug: ChapterSlug | string;
}

export function ChapterProof({ slug }: ChapterProofProps) {
  switch (slug) {
    case "f1insightai":
      return <LangGraphPanelFlow />;
    case "vigil":
      return <VigilNullGrid />;
    case "table-review":
      return <CrossFootLedger />;
    case "pid-intelligence":
      return <PidExhibit />;
    case "ctr-predictor":
      return <LeakDiff />;
    default:
      return null;
  }
}
