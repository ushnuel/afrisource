import Hero from "@/components/sections/Hero";
import TrustSignals from "@/components/sections/TrustSignals";
import FeaturedCommodities from "@/components/sections/FeaturedCommodities";
import HowItWorks from "@/components/sections/HowItWorks";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero />
      <TrustSignals />
      <FeaturedCommodities />
      <HowItWorks />
    </main>
  );
}
