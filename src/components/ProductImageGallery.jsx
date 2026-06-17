"use client";

import { useState } from "react";

export default function ProductImageGallery({ images, productName }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!images || images.length === 0) {
    return null;
  }

  const selectedImage = images[selectedIndex];

  function showPreviousImage() {
    setSelectedIndex(function (currentIndex) {
      if (currentIndex === 0) {
        return images.length - 1;
      }

      return currentIndex - 1;
    });
  }

  function showNextImage() {
    setSelectedIndex(function (currentIndex) {
      if (currentIndex === images.length - 1) {
        return 0;
      }

      return currentIndex + 1;
    });
  }

  return (
    <div>
      <div className="bg-white border border-[#E5E1DC] rounded-xl p-6">
        <div className="relative">
          <img
            src={selectedImage.shop_image_url}
            alt={productName}
            className="
            w-full
            h-[550px]
            object-contain
          "
          />

          {images.length > 1 && (
            <>
              <button
                onClick={showPreviousImage}
                className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                bg-white
                border
                border-[#E5E1DC]
                w-10
                h-10
                rounded-full
                hover:border-[#B7A89A]
                transition
              "
              >
                ←
              </button>

              <button
                onClick={showNextImage}
                className="
                absolute
                right-4
                top-1/2
                -translate-y-1/2
                bg-white
                border
                border-[#E5E1DC]
                w-10
                h-10
                rounded-full
                hover:border-[#B7A89A]
                transition
              "
              >
                →
              </button>
            </>
          )}
        </div>

        {images.length > 1 && (
          <div className="flex justify-center gap-3 mt-6 flex-wrap">
            {images.map((image, index) => (
              <button
                key={image.shop_product_image_id}
                onClick={() => setSelectedIndex(index)}
                className={`
                border
                rounded-xl
                p-1
                transition
                ${
                  selectedIndex === index
                    ? "border-[#8D7B68]"
                    : "border-[#E5E1DC]"
                }
              `}
              >
                <img
                  src={image.shop_image_url}
                  alt={productName}
                  className="
                  w-20
                  h-20
                  object-cover
                  rounded-lg
                "
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
