import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabaseClient";
import FeaturedProductsCarousel from "@/components/FeaturedProductsCarousel";
import ReviewsCarousel from "@/components/ReviewsCarousel";

export default async function HomePage() {
  const { data: products } = await supabase
    .from("shop_products")
    .select("*")
    .limit(10);

  const { data: reviews } = await supabase
    .from("shop_reviews")
    .select("*")
    .order("shop_created_at", { ascending: false })
    .limit(10);

  return (
    <div className="max-w-6xl mx-auto px-4">
      <section className="py-32 text-center">
        <p className="uppercase tracking-[0.3em] text-stone-500 mb-4">
          MiniShop
        </p>

        <h1 className="text-7xl font-light tracking-tight mb-6">
          Curated Living
        </h1>

        <p className="text-stone-600 text-lg max-w-xl mx-auto">
          Discover carefully selected products for your home, style and everyday
          life.
        </p>

        <Link
          href="/products"
          className="
            inline-block
            mt-8
            text-white
            px-8
            py-3
            rounded-none
            transition
            bg-[#8D7B68]
            hover:bg-[#766452]
          "
        >
          Browse Products
        </Link>
      </section>

      <div className="max-w-4xl mx-auto border-t border-[#E5E1DC] my-14"></div>

      <section className="mb-20">
        <h2 className="text-3xl font-light mb-8 text-center">
          Shop by Category
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <Link
            href="/products?group=wardrobe"
            className="
              group
              bg-white
              border
              border-[#E5E1DC]
              rounded-xl
              p-6
              text-center
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-[#B7A89A]
            "
          >
            <Image
              src="/categories/wardrobe.png"
              alt="Wardrobe"
              width={120}
              height={120}
              className="
                w-20
                h-20
                object-cover
                rounded-xl
                mx-auto
                mb-4
                transition-transform
                duration-500
                group-hover:scale-105
              "
            />
            <p className="text-xs uppercase tracking-[0.25em] text-[#1A1A1A]">
              Wardrobe
            </p>
          </Link>

          <Link
            href="/products?group=tech"
            className="
              group
              bg-white
              border
              border-[#E5E1DC]
              rounded-xl
              p-6
              text-center
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-[#B7A89A]
            "
          >
            <Image
              src="/categories/tech.png"
              alt="Tech"
              width={120}
              height={120}
              className="
                w-20
                h-20
                object-cover
                rounded-xl
                mx-auto
                mb-4
                transition-transform
                duration-500
                group-hover:scale-105
              "
            />
            <p className="text-xs uppercase tracking-[0.25em] text-[#1A1A1A]">
              Tech
            </p>
          </Link>

          <Link
            href="/products?group=home"
            className="
              group
              bg-white
              border
              border-[#E5E1DC]
              rounded-xl
              p-6
              text-center
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-[#B7A89A]
            "
          >
            <Image
              src="/categories/home.png"
              alt="Home"
              width={120}
              height={120}
              className="
                w-20
                h-20
                object-cover
                rounded-xl
                mx-auto
                mb-4
                transition-transform
                duration-500
                group-hover:scale-105
              "
            />
            <p className="text-xs uppercase tracking-[0.25em] text-[#1A1A1A]">
              Home
            </p>
          </Link>

          <Link
            href="/products?group=beauty"
            className="
              group
              bg-white
              border
              border-[#E5E1DC]
              rounded-xl
              p-6
              text-center
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-[#B7A89A]
            "
          >
            <Image
              src="/categories/beauty.png"
              alt="Beauty"
              width={120}
              height={120}
              className="
                w-20
                h-20
                object-cover
                rounded-xl
                mx-auto
                mb-4
                transition-transform
                duration-500
                group-hover:scale-105
              "
            />
            <p className="text-xs uppercase tracking-[0.25em] text-[#1A1A1A]">
              Beauty
            </p>
          </Link>
        </div>
      </section>

      <div className="max-w-4xl mx-auto border-t border-[#E5E1DC] my-14"></div>

      <section className="mb-24">
        <h2 className="text-3xl font-light mb-8 text-center">
          Featured Products
        </h2>

        <FeaturedProductsCarousel products={products} />
      </section>

      <div className="max-w-4xl mx-auto border-t border-[#E5E1DC] my-14"></div>

      <section className="mb-24">
        <h2 className="text-3xl font-light mb-8 text-center">
          Why shop with us?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#E5E1DC] p-10 rounded-xl text-center min-h-40 flex flex-col items-center justify-center">
            <div className="w-12 border-t border-[#B7A89A] mb-6"></div>

            <h3 className="font-medium text-lg mb-3">Fast Delivery</h3>

            <p className="text-stone-600 leading-relaxed">
              Get your favorite products delivered quickly.
            </p>
          </div>

          <div className="bg-white border border-[#E5E1DC] p-10 rounded-xl text-center min-h-40 flex flex-col items-center justify-center">
            <div className="w-12 border-t border-[#B7A89A] mb-6"></div>

            <h3 className="font-medium text-lg mb-3">Customer Reviews</h3>

            <p className="text-stone-600 leading-relaxed">
              Read real feedback before buying.
            </p>
          </div>

          <div className="bg-white border border-[#E5E1DC] p-10 rounded-xl text-center min-h-40 flex flex-col items-center justify-center">
            <div className="w-12 border-t border-[#B7A89A] mb-6"></div>

            <h3 className="font-medium text-lg mb-3">Secure Checkout</h3>

            <p className="text-stone-600 leading-relaxed">
              Your orders are safely saved and protected.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto border-t border-[#E5E1DC] my-14"></div>

      <section className="pb-24">
        <h2 className="text-3xl font-light mb-8 text-center">Latest Reviews</h2>

        <ReviewsCarousel reviews={reviews || []} />
      </section>
    </div>
  );
}
