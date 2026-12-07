import React from "react";
import {
  Mail,
  Search,
  ShoppingBag,
  Sparkle,
} from "lucide-react";

const HeroContent = () => {
  return (
    <>
  
      <nav className="relative z-30 flex  items-center justify-between px-6 py-7 md:px-10">
        <h1 className="logo theme-text flex items-center gap-2 text-2xl font-serif tracking-wide">
          <Sparkle size={25} />
          ZEVANA
        </h1>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Search"
            className="nav-item theme-text grid h-12 w-12 place-items-center rounded-full border border-white/50"
          >
            <Search size={20} />
          </button>

          <button
            type="button"
            aria-label="Shopping bag"
            className="nav-item theme-text grid h-12 w-12 place-items-center rounded-full border border-white/50"
          >
            <ShoppingBag size={20} />
          </button>

          <button
            type="button"
            className="nav-item theme-text flex h-12 items-center gap-2 rounded-full border border-white/50 px-4 text-sm"
          >
            <Mail size={20} />
            <span>Contact</span>
          </button>
        </div>
      </nav>

      <div className="relative z-10 mt-10 flex flex-col justify-between gap-8 px-7 md:mt-14 md:flex-row md:px-12">
        <p className="description max-w-sm text-xs italic leading-relaxed text-gray-400">
          At Zevana, we craft dresses that move with grace and
          speak with style. From timeless classics to modern
          silhouettes — designed to make every woman feel
          effortlessly beautiful.
        </p>

        <h2 className="hero-title theme-text max-w-xl text-3xl font-light uppercase leading-tight tracking-[0.08em] md:text-4xl md:text-right">
          Designed to Make
          <br />
          an Entrance.
        </h2>
      </div>
      
    </>
  );
};

export default HeroContent;
