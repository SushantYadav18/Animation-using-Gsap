import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const images = [
  "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600",
  "https://images.unsplash.com/photo-150053085085-b586d89ba3ee?w=600",
  "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600",
];

const ImageCards = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".image-card");

      // Initial position: cards stacked together
      gsap.set(cards, {
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
      });

      // Scroll animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=1200",
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      tl.to(cards, {
        x: (index) => {
          const gap = window.innerWidth < 768 ? 75 : 235;
          return (index - 2) * gap;
        },

        y: (index) => {
          const positions = [20, 65, -20, 65, 20];
          return window.innerHeight * 0.35 + positions[index];
        },

        rotation: (index) => {
          return [-12, -6, 0, 6, 12][index];
        },

        scale: 1,
        duration: 1,
        ease: "power2.out",
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative z-10 -mt-72 h-screen overflow-hidden bg-neutral-950 text-white"
    >
      {/* Section heading */}
      <div className="absolute left-0 top-10 z-20 w-full text-center">
        <p className="text-xs uppercase tracking-[5px] text-gray-400 md:text-sm">
          Explore the world
        </p>

        <h2 className="mt-3 text-3xl font-bold md:text-5xl">
          Beautiful Moments
        </h2>
      </div>

      {/* Image cards */}
      <div className="absolute inset-0">
        {images.map((image, index) => (
          <div
            key={index}
            className="image-card absolute left-1/2 top-[100px] h-[200px] w-[140px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/20 shadow-2xl md:h-[320px] md:w-[220px]"
            style={{
              zIndex: index + 1,
            }}
          >
            <img
              src={image}
              alt={`Beautiful landscape ${index + 1}`}
              className="h-full w-full object-cover"
            />

            <span className="absolute bottom-4 left-4 text-lg font-bold text-white">
              0{index + 1}
            </span>
          </div>
        ))}
      </div>

      {/* Scroll instruction */}
      <div className="absolute bottom-8 left-0 z-20 w-full text-center">
        <p className="text-xs tracking-[4px] text-gray-400">
          SCROLL TO EXPLORE ↓
        </p>
      </div>
    </section>
  );
};

export default ImageCards;