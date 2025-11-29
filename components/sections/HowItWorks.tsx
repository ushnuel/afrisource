import { Search, ClipboardCheck, Ship } from "lucide-react";

export default function HowItWorks() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We make sourcing simple and secure. Here is our step-by-step
            process.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop only) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-200 -z-10" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center bg-white p-4">
              <div className="h-24 w-24 bg-white border-4 border-green-100 rounded-full flex items-center justify-center mb-6">
                <Search className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                1. You Request
              </h3>
              <p className="text-gray-600">
                Submit a quote request with your specifications. We review it
                instantly.
              </p>
            </div>

            <div className="flex flex-col items-center text-center bg-white p-4">
              <div className="h-24 w-24 bg-white border-4 border-green-100 rounded-full flex items-center justify-center mb-6">
                <ClipboardCheck className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                2. We Inspect
              </h3>
              <p className="text-gray-600">
                Our team visits the warehouse, verifies quality, and sends you
                proof.
              </p>
            </div>

            <div className="flex flex-col items-center text-center bg-white p-4">
              <div className="h-24 w-24 bg-white border-4 border-green-100 rounded-full flex items-center justify-center mb-6">
                <Ship className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                3. We Ship
              </h3>
              <p className="text-gray-600">
                We handle logistics and documentation. You receive your goods on
                time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
