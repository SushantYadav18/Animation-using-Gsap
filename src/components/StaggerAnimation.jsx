
import React, { useRef } from "react";
import gsap from "gsap";

const StaggerAnimation = () => {
  const containerRef = useRef(null);

  const handleAnimation = () => {
    gsap.from(".card", {
      y: 100,
      opacity: 0,
      scale: 0.8,
      duration: 1,
      stagger: 0.4,
      // ease:"power3.out"
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-3xl font-bold mb-8">
        My Projects
      </h1>

      <div
        ref={containerRef}
        className="grid grid-cols-1 md:grid-cols-3 gap-5"
      >

        <div className="card bg-green-500 p-10 rounded-xl">
          Project 1
        </div>

        <div className="card bg-blue-500 p-10 rounded-xl">
          Project 2
        </div>

        <div className="card bg-purple-500 p-10 rounded-xl">
          Project 3
        </div>

        <div className="card bg-orange-500 p-10 rounded-xl">
          Project 4
        </div>

        <div className="card bg-pink-500 p-10 rounded-xl">
          Project 5
        </div>

        <div className="card bg-yellow-500 p-10 rounded-xl">
          Project 6
        </div>

      </div>

      <button
        onClick={handleAnimation}
        className="mt-10 bg-black text-white px-6 py-3 rounded-lg"
      >
        Start Animation
      </button>

    </div>
  );
};

export default StaggerAnimation;
