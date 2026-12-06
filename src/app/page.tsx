import { AuthorsNote } from "@/components/v4/AuthorsNote";
import { ChapterSpread } from "@/components/v4/ChapterSpread";
import { ContentsToc } from "@/components/v4/ContentsToc";
import { HeroSpread } from "@/components/v4/HeroSpread";
import { LiveProofDesk } from "@/components/v4/LiveProofDesk";
import { RedThreadOverlay } from "@/components/v4/RedThreadOverlay";

export default function HomePage() {
  return (
    <main id="main-content" className="relative">
      <RedThreadOverlay />
      <HeroSpread />
      <ContentsToc />
      <LiveProofDesk />
      <ChapterSpread />
      <AuthorsNote />
    </main>
  );
}
