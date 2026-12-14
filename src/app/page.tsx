import { ProductCard } from "@/components/ProductCard";
import { Sidebar } from "@/components/Sidebar";
import { products } from "@/data/products";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-start">
      <Sidebar />

      <section className="flex-1">
        <h1 className="mb-5 text-2xl font-bold tracking-tight text-[#1C4166]">
          Product Listing
        </h1>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
