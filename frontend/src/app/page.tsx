import EntranceController from "@/features/intro/EntranceController";
import HeroSection from "@/features/hero/HeroSection";

export default function Home() {
  return (
    <>
      <EntranceController />

      <main className="relative flex flex-1 flex-col">
        <HeroSection />
      </main>
    </>
  );
}