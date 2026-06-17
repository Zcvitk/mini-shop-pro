"use client";

import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";

export default function ProductFilters({ products }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  const searchParams = useSearchParams();
  const selectedGroup = searchParams.get("group");

  const categoryGroups = {
    wardrobe: [
      "mens-shirts",
      "mens-shoes",
      "tops",
      "womens-dresses",
      "womens-shoes",
      "womens-bags",
      "sunglasses",
      "watches",
    ],
    tech: ["smartphones", "laptops", "tablets", "mobile-accessories"],
    home: ["furniture", "home-decoration", "kitchen-accessories"],
    beauty: ["beauty", "fragrances", "skin-care"],
  };

  const categories = [
    "all",
    ...new Set(products.map((product) => product.shop_category)),
  ];

  const filteredProducts = products.filter(function (product) {
    const matchesCategory = selectedGroup
      ? categoryGroups[selectedGroup]?.includes(product.shop_category)
      : selectedCategory === "all" ||
        product.shop_category === selectedCategory;

    const matchesSearch =
      product.shop_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.shop_description
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  function formatLabel(text) {
    return text
      .split("-")
      .map(function (word) {
        return word[0].toUpperCase() + word.slice(1);
      })
      .join(" ");
  }

  const sortedProducts = [...filteredProducts].sort(function (a, b) {
    if (sortOption === "price-low-high") {
      return a.shop_price - b.shop_price;
    }

    if (sortOption === "price-high-low") {
      return b.shop_price - a.shop_price;
    }

    if (sortOption === "name-az") {
      return a.shop_name.localeCompare(b.shop_name);
    }

    if (sortOption === "name-za") {
      return b.shop_name.localeCompare(a.shop_name);
    }

    return 0;
  });

  const productsPerPage = 12;
  const startIndex = (currentPage - 1) * productsPerPage;

  const paginatedProducts = sortedProducts.slice(
    startIndex,
    startIndex + productsPerPage,
  );

  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);

  const endIndex = Math.min(
    startIndex + productsPerPage,
    sortedProducts.length,
  );

  return (
    <>
      <div className="bg-white border border-[#E5E1DC] rounded-xl p-6 mb-10">
        <div className="mb-5">
          <label className="block text-xs uppercase tracking-[0.2em] text-[#8D7B68] mb-2">
            Search
          </label>

          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="
              w-full
              border
              border-[#E5E1DC]
              rounded-xl
              px-4
              py-3
              bg-[#F5F3F0]
              text-[#1A1A1A]
              placeholder:text-stone-400
              focus:outline-none
              focus:border-[#8D7B68]
            "
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs uppercase tracking-[0.2em] text-[#8D7B68] mb-2">
              Category
            </label>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="
                w-full
                border
                border-[#E5E1DC]
                rounded-xl
                px-4
                py-3
                bg-[#F5F3F0]
                text-[#1A1A1A]
                focus:outline-none
                focus:border-[#8D7B68]
              "
            >
              <option value="all">All</option>

              {categories
                .filter((category) => category !== "all")
                .map((category) => (
                  <option key={category} value={category}>
                    {formatLabel(category)}
                  </option>
                ))}
            </select>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.2em] text-[#8D7B68] mb-2">
              Sort by
            </label>

            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="
                w-full
                border
                border-[#E5E1DC]
                rounded-xl
                px-4
                py-3
                bg-[#F5F3F0]
                text-[#1A1A1A]
                focus:outline-none
                focus:border-[#8D7B68]
              "
            >
              <option value="default">Default</option>
              <option value="price-low-high">Price: Low to High</option>
              <option value="price-high-low">Price: High to Low</option>
              <option value="name-az">Name: A to Z</option>
              <option value="name-za">Name: Z to A</option>
            </select>
          </div>
        </div>
      </div>

      {paginatedProducts.length === 0 ? (
        <p className="text-center text-stone-500 py-16">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {paginatedProducts.map((product) => (
            <Link
              href={`/products/${product.shop_id}`}
              key={product.shop_id}
              className="
                group
                block
                bg-white
                border
                border-[#E5E1DC]
                rounded-xl
                overflow-hidden
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-[#B7A89A]
              "
            >
              <div className="bg-white overflow-hidden">
                <img
                  src={product.shop_image_url}
                  alt={product.shop_name}
                  className="
                    w-full
                    h-64
                    object-contain
                    p-6
                    transition-transform
                    duration-500
                    group-hover:scale-105
                  "
                />
              </div>

              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-[#8D7B68] mb-2">
                  {formatLabel(product.shop_category)}
                </p>

                <h2 className="text-base font-medium leading-tight text-[#1A1A1A]">
                  {product.shop_name}
                </h2>

                <p className="text-sm text-stone-600 mt-3 line-clamp-2">
                  {product.shop_description}
                </p>

                <p className="mt-4 text-lg font-semibold text-[#8D7B68]">
                  ${product.shop_price}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}

      <p className="text-sm text-stone-600 mb-4 flex justify-center mt-8">
        Showing {startIndex + 1} to {endIndex} of {sortedProducts.length}{" "}
        products
      </p>

      <div className="flex justify-center gap-4 mt-8">
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="
            border
            border-[#8D7B68]
            text-[#8D7B68]
            px-4
            py-2
            rounded-xl
            disabled:opacity-40
            disabled:cursor-not-allowed
            hover:bg-white
            transition
          "
        >
          ← Previous
        </button>

        <span className="flex items-center text-sm text-stone-700">
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="
            border
            border-[#8D7B68]
            text-[#8D7B68]
            px-4
            py-2
            rounded-xl
            disabled:opacity-40
            disabled:cursor-not-allowed
            hover:bg-white
            transition
          "
        >
          Next →
        </button>
      </div>
    </>
  );
}
