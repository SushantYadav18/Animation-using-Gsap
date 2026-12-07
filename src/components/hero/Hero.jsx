import React, { useRef, useState } from "react";
import gsap from "gsap";

import HeroContent from "./HeroContent";
import ImageCarousel from "./ImageCarousel";
import CarouselControls from "./CarouselControls";
import ProductStrip from "../products/ProductStrip";
import useHeroAnimation from "../../hooks/useHeroAnimation";
import { products } from "../../data/products";

const getGap = () =>
  window.innerWidth < 768 ? 75 : 250;

const Hero = () => {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useHeroAnimation(containerRef);

  const changeSlide = (direction) => {
    const nextIndex =
      (activeIndex + direction + products.length) % products.length;

    setActiveIndex(nextIndex);

    const cards = gsap.utils.toArray(
      ".image-card",
      containerRef.current
    );
    const gap = getGap();

    cards.forEach((card, index) => {
      const position =
        ((index - nextIndex + 2 + products.length) %
          products.length) - 2;

      gsap.to(card, {
        x: position * gap,
        y: [10, -10, 0, -10, 10][position + 2] - 70,
        rotation: [-5, -3, 0, 3, 5][position + 2],
        scale: position === 0 ? 1.08 : 1,
        duration: 0.8,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#101010] text-white"
    >
      <div
        className="hero-background pointer-events-none absolute inset-0 z-0 bg-white"
        aria-hidden="true"
      />
      <HeroContent />
      <ImageCarousel />
      <CarouselControls
        onPrevious={() => changeSlide(-1)}
        onNext={() => changeSlide(1)}
      />
      <ProductStrip activeIndex={activeIndex} />

      <div className="absolute bottom-8 left-0 z-20 w-full text-center">
        <p className="theme-text text-xs tracking-[4px]">
          SCROLL TO EXPLORE ↓
        </p>
      </div>
    </section>
  );
};

export default Hero;
