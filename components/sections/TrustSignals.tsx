import { ShieldCheck, Truck, BadgeCheck } from "lucide-react";

export default function TrustSignals() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg">
            <div className="h-12 w-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
              <BadgeCheck className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              100% Inspected
            </h3>
            <p className="text-gray-600">
              We physically inspect every single shipment. You get exactly what
              you ordered.
            </p>
          </div>

          <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg">
            <div className="h-12 w-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
              <Truck className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Global Logistics
            </h3>
            <p className="text-gray-600">
              We handle all export documentation, customs, and shipping
              arrangements.
            </p>
          </div>

          <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg">
            <div className="h-12 w-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-4">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Verified Suppliers
            </h3>
            <p className="text-gray-600">
              We only source from vetted farms and aggregators with proven track
              records.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
