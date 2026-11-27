import { AuthorsNote } from "@/components/v4/AuthorsNote";
import { ChapterSpread } from "@/components/v4/ChapterSpread";
import { ContentsToc } from "@/components/v4/ContentsToc";
import { HeroSpread } from "@/components/v4/HeroSpread";
import { RedThreadOverlay } from "@/components/v4/RedThreadOverlay";

export default function HomePage() {
  return (
    <main id="main-content" className="relative">
      <RedThreadOverlay />
      <HeroSpread />
      <ContentsToc />
      <ChapterSpread />
      <AuthorsNote />
    </main>
  );
}
