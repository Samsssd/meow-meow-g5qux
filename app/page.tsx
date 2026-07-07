import { HeroScene } from "@/components/HeroScene";
import { FeatureReveal } from "@/components/FeatureReveal";
import { DidYouKnow } from "@/components/DidYouKnow";
import { ClosingCTA } from "@/components/ClosingCTA";

export default function HomePage() {
  return (
    <>
      <HeroScene />
      <FeatureReveal />
      <DidYouKnow />
      <ClosingCTA />
    </>
  );
}
