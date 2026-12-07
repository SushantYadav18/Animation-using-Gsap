import React from "react";
import { products } from "../../data/products";

const ImageCarousel = () => {
  return (
    <div className="absolute inset-0">
      {products.map((product) => (
        <div
          key={product.id}
          className="image-card absolute left-1/2 top-[50%] h-[220px] w-[145px] overflow-hidden rounded-2xl border border-white/20  md:h-[320px] md:w-[220px]"
          style={{ zIndex: product.id }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="carousel-photo absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={product.bgimage}
            alt=""
            aria-hidden="true"
            className="carousel-bgimage absolute inset-0 h-full w-full object-cover opacity-0"
          />
          <span className="absolute bottom-4 left-4 text-lg font-bold text-white">
            0{product.id}
          </span>
        </div>
      ))}
    </div>
  );
};

export default ImageCarousel;
