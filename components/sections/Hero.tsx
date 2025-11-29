import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function Hero() {
  return (
    <div className="relative bg-gray-900 h-[600px]">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <img
          src="/images/hero_bg.png"
          alt="Shipping Port"
          className="w-full h-full object-cover opacity-40"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6 max-w-3xl">
          Premium African Commodities, <br />
          <span className="text-green-400">Sourced & Verified.</span>
        </h1>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl">
          We are your boots on the ground. No scams. No low quality. We inspect
          every shipment before it leaves the port.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/quote">
            <Button
              size="lg"
              className="bg-green-600 hover:bg-green-700 text-white text-lg px-8"
            >
              Get a Quote
            </Button>
          </Link>
          <Link href="/commodities">
            <Button
              variant="outline"
              size="lg"
              className="text-white border-white hover:bg-white/10 text-lg px-8 bg-primary"
            >
              Browse Commodities
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
