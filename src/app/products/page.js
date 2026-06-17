import { supabase } from "@/lib/supabaseClient";
import { Suspense } from "react";
import ProductFilters from "@/components/ProductFilters";

export default async function ProductsPage() {
  const { data: products, error } = await supabase
    .from("shop_products")
    .select("*");

  if (error) {
    return (
      <p className="text-center text-stone-600 py-20">
        Error loading products.
      </p>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <section className="text-center mb-14">
        <p className="uppercase tracking-[0.3em] text-stone-500 mb-4">
          Collection
        </p>

        <h1 className="text-5xl font-light tracking-tight mb-4">Products</h1>

        <p className="text-stone-600 max-w-xl mx-auto">
          Browse curated pieces across wardrobe, technology, home and beauty.
        </p>
      </section>

      <Suspense
        fallback={
          <p className="text-center text-stone-600 py-20">
            Loading products...
          </p>
        }
      >
        <ProductFilters products={products} />
      </Suspense>
    </div>
  );
}
