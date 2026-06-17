"use client";

export default function ReviewsCarousel({ reviews }) {
  const carouselReviews = [...reviews, ...reviews];

  return (
    <div className="overflow-hidden">
      <div className="flex animate-scroll text-center">
        {carouselReviews.map((review, index) => (
          <div
            key={`${review.shop_review_id}-${index}`}
            className="
              w-[340px]
  flex-shrink-0
  mr-6
  bg-white
  border
  border-[#E5E1DC]
  rounded-xl
  p-6
  text-center
            "
          >
            <p className="text-[#B7A89A] mb-4">
              {"★".repeat(review.shop_rating)}
            </p>

            <p className="text-stone-600 leading-relaxed line-clamp-4">
              {review.shop_comment}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
