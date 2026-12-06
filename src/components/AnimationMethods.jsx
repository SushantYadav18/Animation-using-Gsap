
import React, { useRef } from "react";
import gsap from "gsap";


const AnimationMethods = () => {
  const boxRef = useRef(null);

  // Method 1: TO
  const animateTo = () => {
    gsap.to(boxRef.current, {
      x: 200,
      rotation: 360,
      duration: 2,
    });
  };

  // Method 2: FROM
  const animateFrom = () => {
    gsap.from(boxRef.current, {
      x: -200,
      opacity: 0,
      duration: 2,
    });
  };

  // Method 3: FROM TO
  const animateFromTo = () => {
    gsap.fromTo(
      boxRef.current,
      {
        x: -200,
        scale: 0.5,
        opacity: 0,
      },
      {
        x: 200,
        scale: 1,
        opacity: 1,
        duration: 2,
      }
    );
  };

  return (
    <div className="min-h-screen p-10 bg-gray-100">
      <div
        ref={boxRef}
        className="w-24 h-24 bg-green-500 rounded-xl"
      />

      <div className="flex gap-4 mt-10 flex-wrap">
        <button onClick={animateTo}>
          GSAP TO
        </button>

        <button onClick={animateFrom}>
          GSAP FROM
        </button>

        <button onClick={animateFromTo}>
          GSAP FROM TO
        </button>
      </div>
    </div>
  );
};

export default AnimationMethods;
