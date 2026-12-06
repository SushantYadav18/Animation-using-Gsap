
import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  Search,
  ShoppingBag,
  Mail,
  Sparkle,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const images = [
  "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600",
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600",
];

const productNames = [
  "Noir Elegance",
  "Midnight Dress",
  "Classic Beauty",
  "Modern Muse",
  "Timeless Style",
];

const productPrices = [
  "€120",
  "€140",
  "€160",
  "€130",
  "€150",
];

const getGap = () =>
  window.innerWidth < 768 ? 75 : 250;

const Hero = () => {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // --------------------------------
  // LEFT / RIGHT IMAGE NAVIGATION
  // --------------------------------

  const changeSlide = (direction) => {
    const nextIndex =
      (activeIndex + direction + images.length) % images.length;

    setActiveIndex(nextIndex);

    const cards = gsap.utils.toArray(
      ".image-card",
      containerRef.current
    );

    const gap = getGap();

    cards.forEach((card, index) => {
      let position =
        ((index - nextIndex + 2 + images.length) % images.length) - 2;

      gsap.to(card, {
        x: position * gap,
        y: [10, -10, 0, -10, 10][position + 2],
        rotation: [-5, -3, 0, 3, 5][position + 2],
        scale: position === 0 ? 1.08 : 1,
        duration: 0.8,
        ease: "power3.out",
      });
    });
  };

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".image-card");

      // RESPONSIVE CARD POSITIONS
      const gap = getGap();

      const xPositions = [-2, -1, 0, 1, 2].map(
        (position) => position * gap
      );

      const yPositions = [10, -10, 0, -10, 10];

      const rotations = [-5, -3, 0, 3, 5];

      // INITIAL CARD POSITION
      gsap.set(cards, {
        xPercent: -50,
        yPercent: -50,
        x: 0,
        y: 0,
        rotation: 0,
        scale: 0.8,
        opacity: 0,
      });

      // INITIAL PRODUCT AND BUTTON VISIBILITY
      gsap.set(".product-strip", {
        autoAlpha: 0,
        y: 50,
      });

      gsap.set(".carousel-controls", {
        autoAlpha: 0,
      });

      // --------------------------------
      // 1. YOUR ORIGINAL INTRO ANIMATION
      // --------------------------------

      const tl = gsap.timeline();

      tl.from(".logo", {
        y: -30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      })

        .from(
          ".nav-item",
          {
            y: -20,
            opacity: 0,
            stagger: 0.15,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.3"
        )

        .from(".description", {
          x: -40,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
        })

        .from(
          ".hero-title",
          {
            x: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.4"
        )

        // IMAGE CARDS APPEAR ONE BY ONE
        .to(cards, {
            y:-100,
          opacity: 1,
          scale: 1,
          duration: 1,
          stagger: 0.8,
          ease: "back.out(1.7)",
        });

      // --------------------------------
      // 2. SCROLL TRIGGER
      // --------------------------------

      const scrollTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=1400",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // SPREAD IMAGE CARDS
      scrollTimeline.to(cards, {
        x: (index) => xPositions[index],
        y: (index) => yPositions[index] - 70,
        rotation: (index) => rotations[index],
        duration: 1,
        ease: "power2.out",
      });

      // CHANGE BACKGROUND TO WHITE
      scrollTimeline.to(
        containerRef.current,
        {
          backgroundColor: "#ffffff",
          duration: 0.6,
        },
        "-=0.3"
      );

      // CHANGE TEXT COLOR
      scrollTimeline.to(
        ".theme-text",
        {
          color: "#111111",
          duration: 0.5,
        },
        "<"
      );

      // CHANGE NAVBAR BORDER
      scrollTimeline.to(
        ".nav-item",
        {
          borderColor: "#222222",
          duration: 0.5,
        },
        "<"
      );

      // DESCRIPTION COLOR
      scrollTimeline.to(
        ".description",
        {
          color: "#666666",
          duration: 0.5,
        },
        "<"
      );

      // SHOW LEFT AND RIGHT BUTTONS
      scrollTimeline.to(
        ".carousel-controls",
        {
          autoAlpha: 1,
          duration: 0.5,
        },
        "<"
      );

      // SHOW PRODUCT CARDS
      scrollTimeline.to(".product-strip", {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
      });

    },
    {
      scope: containerRef,
    }
  );

  return (
    <>
    <section
      ref={containerRef}
      className="relative mx-auto h-screen min-h-[700px] overflow-hidden rounded-[35px] bg-[#101010] text-white md:min-h-[850px]"
    >

      {/* NAVBAR */}

      <nav className="relative z-30 flex items-center justify-between px-6 py-7 md:px-10">
        <h1 className="logo theme-text flex items-center gap-2 text-2xl font-serif tracking-wide">
          <Sparkle size={25} />
          ZEVANA
        </h1>

        <div className="flex items-center gap-3">
          <button className="nav-item theme-text rounded-full border border-white/40 p-3">
            <Search size={18} />
          </button>

          <button className="nav-item theme-text rounded-full border border-white/40 p-3">
            <ShoppingBag size={18} />
          </button>

          <button className="nav-item theme-text flex items-center gap-2 rounded-full border border-white/40 px-4 py-3 text-sm">
            <Mail size={17} />
            <span>Contact</span>
          </button>
        </div>
      </nav>

      {/* HERO TEXT */}

      <div className="relative z-10 mt-10 flex flex-col justify-between gap-8 px-7 md:mt-14 md:flex-row md:px-12">
        <p className="description max-w-sm text-xs italic leading-relaxed text-gray-400">
          At Zevana, we craft dresses that move with grace and
          speak with style. From timeless classics to modern
          silhouettes — designed to make every woman feel
          effortlessly beautiful.
        </p>

        <h2 className="hero-title theme-text max-w-xl text-3xl font-light uppercase leading-tight tracking-wide md:text-5xl md:text-right">
          Designed to Make
          <br />
          an Entrance.
        </h2>
      </div>

      {/* FASHION IMAGE CARDS */}

      <div className="absolute inset-0">
        {images.map((image, index) => (
          <div
            key={index}
            className="image-card absolute left-1/2 top-[60%] h-[220px] w-[145px] overflow-hidden rounded-2xl border border-white/20 shadow-2xl md:h-[340px] md:w-[220px]"
            style={{
              zIndex: index + 1,
            }}
          >
            <img
              src={image}
              alt={`Fashion model ${index + 1}`}
              className="h-full w-full object-cover"
            />

            <span className="absolute bottom-4 left-4 text-lg font-bold text-white">
              0{index + 1}
            </span>
          </div>
        ))}
      </div>

      {/* LEFT / RIGHT BUTTONS */}

      <div className="carousel-controls absolute right-5 top-[62%] z-40 flex gap-3 md:right-10">
        <button
          onClick={() => changeSlide(-1)}
          className="rounded-full border border-black/40 p-2 text-black transition hover:bg-black hover:text-white"
          aria-label="Previous image"
        >
          <ArrowLeft size={20} />
        </button>

        <button
          onClick={() => changeSlide(1)}
          className="rounded-full border border-black/40 p-2 text-black transition hover:bg-black hover:text-white"
          aria-label="Next image"
        >
          <ArrowRight size={20} />
        </button>
      </div>

      {/* PRODUCT IMAGE STRIP */}

      <div className="product-strip absolute bottom-0 left-0 z-30 grid h-[260px] w-full grid-cols-5 border-t border-black/30 bg-white">

        {images.map((_, index) => {
          const productIndex =
            (activeIndex + index) % images.length;

          return (
            <div
              key={productIndex}
              className={`relative min-w-0 border-r border-gray-200 ${
                index === 0 ? "bg-gray-100" : "bg-white"
              }`}
            >
              <div className="relative h-[200px] overflow-hidden">
                <img
                  src={images[productIndex]}
                  alt={productNames[productIndex]}
                  className="h-full w-full object-cover"
                />

                <span className="absolute left-2 top-2 text-white">
                  ♥
                </span>
              </div>

              <div className="flex items-center justify-between gap-1 px-2 py-2">
                <p className="truncate text-[10px] text-gray-700 md:text-xs">
                  {productNames[productIndex]}
                </p>

                <p className="shrink-0 text-[10px] font-bold text-black md:text-xs">
                  {productPrices[productIndex]}
                </p>
              </div>

              <p className="px-2 text-[9px] text-gray-400">
                ★★★★★
              </p>
            </div>
          );
        })}

      </div>

      {/* SCROLL INSTRUCTION */}

      <div className="absolute bottom-8 left-0 z-20 w-full text-center">
        <p className="theme-text text-xs tracking-[4px]">
          SCROLL TO EXPLORE ↓
        </p>
      </div>

    </section>

    
    </>
  );
};

export default Hero;
