"use client";

import { supabase } from "@/lib/supabaseClient";
import toast from "react-hot-toast";

export default function ImportProductsPage() {
  async function importDummyProducts() {
    const response = await fetch("https://dummyjson.com/products?limit=100");
    const data = await response.json();

    const productsToInsert = data.products.map(function (product) {
      return {
        shop_external_id: product.id,
        shop_name: product.title,
        shop_description: product.description,
        shop_price: product.price,
        shop_category: product.category,
        shop_stock: product.stock,
        shop_image_url: product.thumbnail,
      };
    });

    const { data: insertedProducts, error } = await supabase
      .from("shop_products")
      .insert(productsToInsert)
      .select();

    if (error) {
      toast.error(error.message);
      return;
    }

    const imagesToInsert = [];

    data.products.forEach(function (dummyProduct) {
      const insertedProduct = insertedProducts.find(function (product) {
        return product.shop_external_id === dummyProduct.id;
      });

      if (!insertedProduct) {
        return;
      }

      dummyProduct.images.forEach(function (imageUrl, index) {
        imagesToInsert.push({
          shop_product_id: insertedProduct.shop_id,
          shop_image_url: imageUrl,
          shop_image_order: index,
        });
      });
    });

    const { error: imagesError } = await supabase
      .from("shop_product_images")
      .insert(imagesToInsert);

    if (imagesError) {
      toast.error(imagesError.message);
      return;
    }

    alert("Products and images imported successfully");
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Import Products</h1>

      <button
        onClick={importDummyProducts}
        className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800"
      >
        Import 100 DummyJSON Products
      </button>
    </div>
  );
}
