import ProductCard from "@/components/ui/ProductCard";
import commodities from "@/data/commodities.json";

export default function CommoditiesPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Our Commodities
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We source the finest agricultural products from verified suppliers
            across Nigeria and West Africa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {commodities.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              description={product.description}
              image={product.image}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
