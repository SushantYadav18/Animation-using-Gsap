import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Search, ShoppingBag, Mail, Sparkle } from "lucide-react";

const TimelineAnimation = () => {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline();

      tl.from(".heading", {
        y: -40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      })
        .from(
          ".nav button",
          {
            y: -20,
            opacity: 0,
            stagger: 0.15,
            duration: 0.5,
          },
          "-=0.4"
        )
        .from(".hero-content p", {
          x: -50,
          opacity: 0,
          duration: 0.7,
        })
        .from(
          ".hero-content h1",
          {
            x: -50,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.3"
        )
        .from(
          ".hero-content button",
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
          },
          "-=0.3"
        );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen bg-gray-900 text-white"
    >
      {/* Navbar */}
      <nav className="flex h-20 w-full items-center justify-between bg-black px-6 md:px-16">
        <h1 className="heading flex items-center gap-2 text-2xl font-bold uppercase md:text-4xl">
          <Sparkle />
          ZEVANA
        </h1>

        <div className="nav flex items-center gap-4 md:gap-10">
          <button>
            <Search />
          </button>

          <button>
            <ShoppingBag />
          </button>

          <button className="flex items-center gap-2">
            <Mail />
            <span className="hidden md:block">Contact</span>
          </button>
        </div>
      </nav>

      {/* Hero content */}
      <div className="hero-content flex min-h-[calc(100vh-80px)] flex-col items-center justify-center px-6 pb-40 text-center">
        <p className="mb-6 text-sm uppercase tracking-[5px] text-gray-400">
          Discover the beauty of nature
        </p>

        <h1 className="max-w-4xl text-4xl font-bold uppercase leading-tight md:text-7xl">
          Designed to Make an Entrance
        </h1>

        <p className="mt-6 max-w-xl text-gray-300">
          Explore beautiful destinations and discover unforgettable moments
          through our visual journey.
        </p>

        <button className="mt-8 rounded-full bg-white px-8 py-3 font-semibold text-black transition hover:bg-gray-300">
          Explore Now
        </button>
      </div>
    </section>
  );
};

export default TimelineAnimation;