"use client";

import Link from "next/link";

export default function FeaturedProductsCarousel({ products }) {
  const carouselProducts = [...products, ...products];

  return (
    <div className="overflow-hidden">
      <div className="flex animate-scroll">
        {carouselProducts.map((product, index) => (
          <Link
            key={`${product.shop_id}-${index}`}
            href={`/products/${product.shop_id}`}
            className="
              group
              flex-shrink-0
              w-[260px]
              mr-6
              bg-white
              border
              border-[#E5E1DC]
              rounded-xl
              p-4
              transition-all
              duration-300
              hover:border-[#B7A89A]
            "
          >
            <div className="overflow-hidden rounded-lg mb-4">
              <img
                src={product.shop_image_url}
                alt={product.shop_name}
                className="
                  w-full
                  h-56
                  object-cover
                  transition-transform
                  duration-500
                  group-hover:scale-105
                "
              />
            </div>

            <h3 className="mt-2 text-sm font-medium text-[#1A1A1A] leading-snug">
              {product.shop_name}
            </h3>

            <p className="mt-3 text-[#8D7B68] font-semibold">
              ${product.shop_price}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
