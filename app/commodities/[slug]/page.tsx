import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import commodities from "@/data/commodities.json";

// This is a Server Component
export function generateStaticParams() {
  return commodities.map((product) => ({
    slug: product.slug,
  }));
}

export default async function CommodityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = commodities.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb / Back Link */}
        <div className="mb-8">
          <Link
            href="/commodities"
            className="inline-flex items-center text-gray-600 hover:text-green-700"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Commodities
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Image Gallery */}
          <div>
            <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200 mb-4 overflow-hidden">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-gray-400 text-lg">
                  Image: {product.name}
                </span>
              )}
            </div>
          </div>

          {/* Right Column: Details */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {product.name}
            </h1>
            <div className="flex items-center mb-6">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Available for Export
              </span>
              <span className="ml-4 text-sm text-gray-500">
                Origin: {product.origin}
              </span>
            </div>

            <p className="text-lg text-gray-600 mb-8">{product.description}</p>

            {/* Specs Table */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Product Specifications
              </h3>
              <div className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden">
                <dl className="divide-y divide-gray-200">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div
                      key={key}
                      className="px-4 py-3 grid grid-cols-2 gap-4 sm:px-6"
                    >
                      <dt className="text-sm font-medium text-gray-500">
                        {key}
                      </dt>
                      <dd className="text-sm text-gray-900">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Logistics Info */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Logistics &amp; Shipping
              </h3>
              <ul className="space-y-3">
                {Object.entries(product.logistics).map(([key, value]) => (
                  <li key={key} className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                    <span className="text-sm text-gray-600">
                      <strong className="font-medium text-gray-900">
                        {key}:
                      </strong>{" "}
                      {value}
                    </span>
                  </li>
                ))}
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                  <span className="text-sm text-gray-600">
                    <strong className="font-medium text-gray-900">MOQ:</strong>{" "}
                    {product.moq}
                  </span>
                </li>
              </ul>
            </div>

            {/* CTA */}
            <div className="pt-6 border-t border-gray-200">
              <Link
                href={`/quote?commodity=${encodeURIComponent(product.name)}`}
              >
                <Button
                  size="lg"
                  className="w-full md:w-auto bg-green-700 hover:bg-green-800 text-lg px-8"
                >
                  Request a Quote for {product.name}
                </Button>
              </Link>
              <p className="mt-4 text-sm text-gray-500 text-center md:text-left">
                Typically replies within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
