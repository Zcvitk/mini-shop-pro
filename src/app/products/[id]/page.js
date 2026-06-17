import { supabase } from "@/lib/supabaseClient";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import AddReviewForm from "@/components/AddReviewForm";
import WishlistButton from "@/components/WishlistButton";
import ProductImageGallery from "@/components/ProductImageGallery";

export default async function SingleProductPage({ params }) {
  const { id } = await params;

  const { data: product, error } = await supabase
    .from("shop_products")
    .select("*")
    .eq("shop_id", id)
    .single();

  if (error) {
    return (
      <p className="text-center text-stone-600 py-20">Error loading product.</p>
    );
  }

  if (!product) {
    return (
      <p className="text-center text-stone-600 py-20">Product not found.</p>
    );
  }

  const { data: relatedProducts } = await supabase
    .from("shop_products")
    .select("*")
    .eq("shop_category", product.shop_category)
    .neq("shop_id", id)
    .limit(3);

  const { data: reviewsData } = await supabase
    .from("shop_reviews")
    .select("*")
    .eq("shop_product_id", id)
    .order("shop_created_at", { ascending: false });

  const reviews = reviewsData || [];
  const reviewUserIds = reviews.map((review) => review.shop_user_id);

  const { data: profilesData } =
    reviewUserIds.length > 0
      ? await supabase
          .from("shop_profiles")
          .select("*")
          .in("shop_user_id", reviewUserIds)
      : { data: [] };

  const profiles = profilesData || [];

  const reviewsWithProfiles = reviews.map((review) => {
    const profile = profiles.find(
      (profile) => profile.shop_user_id === review.shop_user_id,
    );

    return {
      ...review,
      profile,
    };
  });

  const { data: productImages } = await supabase
    .from("shop_product_images")
    .select("*")
    .eq("shop_product_id", id)
    .order("shop_image_order");

  const averageRating =
    reviews.length === 0
      ? 0
      : reviews.reduce((total, review) => total + review.shop_rating, 0) /
        reviews.length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <Link
        href="/products"
        className="text-xs uppercase tracking-[0.25em] text-stone-500 hover:text-[#8D7B68] transition"
      >
        ← Back to products
      </Link>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-10">
        <ProductImageGallery
          images={
            productImages?.length > 0
              ? productImages
              : [
                  {
                    shop_product_image_id: product.shop_id,
                    shop_image_url: product.shop_image_url,
                  },
                ]
          }
          productName={product.shop_name}
        />

        <div className="bg-white border border-[#E5E1DC] rounded-xl p-8">
          <p className="uppercase tracking-[0.3em] text-stone-500 mb-4">
            {product.shop_category}
          </p>

          <h1 className="text-5xl font-light tracking-tight mb-4">
            {product.shop_name}
          </h1>

          {reviews.length > 0 && (
            <p className="text-[#B7A89A] mb-6">
              {"★".repeat(Math.round(averageRating))}{" "}
              <span className="text-stone-500">
                {averageRating.toFixed(1)} ({reviews.length} reviews)
              </span>
            </p>
          )}

          <p className="text-stone-600 leading-relaxed mb-6">
            {product.shop_description}
          </p>

          <p className="text-3xl font-semibold text-[#8D7B68] mb-6">
            ${product.shop_price}
          </p>

          <p className="text-sm text-stone-500 mb-8">
            {product.shop_stock > 0
              ? `In stock: ${product.shop_stock}`
              : "Out of stock"}
          </p>

          {product.shop_stock > 0 ? (
            <AddToCartButton product={product} />
          ) : (
            <button
              disabled
              className="w-full bg-stone-300 text-white px-6 py-3 cursor-not-allowed"
            >
              Out of Stock
            </button>
          )}
        </div>
      </section>

      <div className="max-w-4xl mx-auto border-t border-[#E5E1DC] my-16"></div>

      <section>
        <h2 className="text-3xl font-light mb-8 text-center">
          Customer Reviews
        </h2>

        <AddReviewForm productId={id} />

        {reviews.length === 0 ? (
          <p className="text-center text-stone-500 mt-8">No reviews yet.</p>
        ) : (
          <div className="space-y-4 mt-8">
            {reviewsWithProfiles.map((review) => (
              <div
                key={review.shop_review_id}
                className="bg-white border border-[#E5E1DC] rounded-xl p-6"
              >
                <div className="flex justify-between gap-4 mb-3">
                  <p className="font-medium">
                    {review.profile?.shop_username || "Anonymous"}
                  </p>

                  <p className="text-[#B7A89A]">
                    {"★".repeat(review.shop_rating)}
                  </p>
                </div>

                <p className="text-xs uppercase tracking-[0.2em] text-stone-400 mb-4">
                  {new Date(review.shop_created_at).toLocaleDateString(
                    "en-US",
                    {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    },
                  )}
                </p>

                <p className="text-stone-600 leading-relaxed">
                  {review.shop_comment}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="max-w-4xl mx-auto border-t border-[#E5E1DC] my-16"></div>

      <section>
        <h2 className="text-3xl font-light mb-8 text-center">
          You may also like
        </h2>

        {relatedProducts?.length === 0 ? (
          <p className="text-center text-stone-500">
            No related products found.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {relatedProducts?.map((item) => (
              <Link
                key={item.shop_id}
                href={`/products/${item.shop_id}`}
                className="
                  group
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
                    src={item.shop_image_url}
                    alt={item.shop_name}
                    className="
                      h-48
                      w-full
                      object-cover
                      transition-transform
                      duration-500
                      group-hover:scale-105
                    "
                  />
                </div>

                <p className="font-medium leading-snug text-[#1A1A1A]">
                  {item.shop_name}
                </p>

                <p className="mt-2 font-semibold text-[#8D7B68]">
                  ${item.shop_price}
                </p>

                <p className="text-sm text-stone-500 my-4">
                  {item.shop_stock > 0
                    ? `In stock: ${item.shop_stock}`
                    : "Out of stock"}
                </p>

                <WishlistButton productId={item.shop_id} />
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
