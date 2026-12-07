import React from "react";

const CarouselControls = ({ onPrevious, onNext }) => {
  return (
    <div className="carousel-controls absolute right-5 top-[62%] z-40 flex gap-3 md:right-10">
      <button
        type="button"
        onClick={onPrevious}
        className="grid h-11 w-11 place-items-center rounded-full border border-black/40 text-black transition hover:bg-black hover:text-white"
        aria-label="Previous image"
      >
        ←
      </button>

      <button
        type="button"
        onClick={onNext}
        className="grid h-11 w-11 place-items-center rounded-full border border-black/40 text-black transition hover:bg-black hover:text-white"
        aria-label="Next image"
      >
        →
      </button>
    </div>
  );
};

export default CarouselControls;
