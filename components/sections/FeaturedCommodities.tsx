import Link from "next/link";
import ProductCard from "@/components/ui/ProductCard";
import commodities from "@/data/commodities.json";

export default function FeaturedCommodities() {
  // Take only the first 3 items for the featured section
  const featured = commodities.slice(0, 3);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Featured Commodities
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We source a wide range of premium agricultural products. Here are
            some of our most popular exports.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              description={product.description}
              image={product.image}
            />
          ))}
        </div>

        <div className="text-center">
          <Link href="/commodities">
            <span className="text-green-600 font-semibold hover:text-green-700 flex items-center justify-center gap-2">
              View All Commodities &rarr;
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
