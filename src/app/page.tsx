import { IntroSplash } from "@/components/ui/IntroSplash";
import { FloatingSplitNavbar } from "@/components/ui/FloatingSplitNavbar";
import { HeroShowcaseStack } from "@/components/sections/HeroShowcaseStack";
import { ProjectArchive } from "@/components/sections/ProjectArchive";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { ProcessServices } from "@/components/sections/ProcessServices";
import { FaqFolderSection } from "@/components/sections/FaqFolderSection";
import { ContactFooter } from "@/components/sections/ContactFooter";

export default function HomePage() {
  return (
    <>
      <IntroSplash />
      <FloatingSplitNavbar />
      <main>
        <HeroShowcaseStack />
        <ProjectArchive />
        <BeforeAfterSection />
        <ProcessServices />
        <FaqFolderSection />
      </main>
      <ContactFooter />
    </>
  );
}
