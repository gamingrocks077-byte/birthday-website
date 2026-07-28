import StarBackground from "@/components/StarBackground";
import CursorGlow from "@/components/CursorGlow";
import Hero from "@/components/Hero";
import StorySection from "@/components/StorySection";
import InteractiveCards from "@/components/InteractiveCards";

export default function Home() {
  return (
    <main className="relative bg-black overflow-hidden">
      <StarBackground />
      <CursorGlow />
      <Hero />
      <StorySection />
      <InteractiveCards />
    </main>
  );
}