import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, Globe, ShieldCheck, TrendingUp } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-green-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Bridging the Gap Between African Farms and Global Markets
          </h1>
          <p className="text-xl text-green-100 max-w-3xl mx-auto">
            We are on a mission to simplify commodity sourcing from Nigeria and
            West Africa, ensuring transparency, quality, and trust in every
            transaction.
          </p>
        </div>
      </section>

      {/* Our Story / Mission */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200 overflow-hidden">
                <img
                  src="/images/about_team.png"
                  alt="Quality Inspection Team"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Sourcing agricultural commodities from Africa has historically
                been fraught with challenges, unreliable suppliers, quality
                discrepancies, and opaque logistics. We started AfriSource to
                change that narrative.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                By combining on-the-ground presence with rigorous quality
                control and transparent communication, we provide international
                buyers with a safe, reliable gateway to West Africa&apos;s rich
                agricultural resources.
              </p>
              <div className="flex items-center space-x-4 text-green-700 font-medium">
                <CheckCircle2 className="h-6 w-6" />
                <span>Verified Suppliers Only</span>
              </div>
              <div className="flex items-center space-x-4 text-green-700 font-medium mt-2">
                <CheckCircle2 className="h-6 w-6" />
                <span>End-to-End Logistics Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These principles guide every interaction and transaction we
              handle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-600 mb-6">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Integrity First
              </h3>
              <p className="text-gray-600">
                We believe in radical transparency. No hidden fees, no
                bait-and-switch. What we quote is what you get.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-600 mb-6">
                <TrendingUp className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Quality Obsessed
              </h3>
              <p className="text-gray-600">
                We don&apos;t just broker deals; we inspect them. Our team
                physically verifies product quality before shipment.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-600 mb-6">
                <Globe className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Global Standards
              </h3>
              <p className="text-gray-600">
                We bridge the gap by operating with the professionalism, speed,
                and documentation standards international buyers expect.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Ready to Source with Confidence?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Explore our catalog of premium commodities or get in touch to
            discuss your specific requirements.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/commodities">
              <Button
                size="lg"
                className="bg-green-700 hover:bg-green-800 text-lg px-8"
              >
                View Commodities
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="text-lg px-8">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
