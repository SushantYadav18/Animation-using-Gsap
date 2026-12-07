import React from "react";
import { products } from "../../data/products";

const ProductStrip = ({ activeIndex }) => {
  return (
    <div className="product-strip absolute bottom-0 left-0 z-30 grid h-[220px] w-full grid-cols-5 border-t border-black/30 bg-white">
      {products.map((_, index) => {
        const productIndex =
          (activeIndex + index) % products.length;
        const product = products[productIndex];

        return (
          <div
            key={product.id}
            className={`relative min-w-0 border-r border-gray-200 ${
              index === 0 ? "bg-gray-100" : "bg-white"
            }`}
          >
            <div className="relative h-[165px] overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
              <span className="absolute left-2 top-2 text-white">♥</span>
            </div>

            <div className="flex items-center justify-between gap-1 px-2 py-2">
              <p className="truncate text-[10px] text-gray-700 md:text-xs">
                {product.name}
              </p>
              <p className="shrink-0 text-[10px] font-bold text-black md:text-xs">
                {product.price}
              </p>
            </div>

            <p className="px-2 text-[9px] text-gray-400">★★★★★</p>
          </div>
        );
      })}
    </div>
  );
};

export default ProductStrip;
