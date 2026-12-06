import React from "react";
import { useRef } from "react";
import { gsap } from "gsap";

const FirstAnimation = () => {
  const boxRef = useRef(null);

  const handleAnimation = () => {
    gsap.to(boxRef.current, { x: 100, scale:1.5, rotation:360, opacity:0, duration: 1 });
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-4">
      <div
        ref={boxRef}
        style={{ width: 100, height: 100, backgroundColor: "blue" }}
      ></div>
      <button
        onClick={handleAnimation}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 border-b-4 border-blue-800 hover:border-blue-900"
      >
        Animate
      </button>
    </div>
  );
};

export default FirstAnimation;
