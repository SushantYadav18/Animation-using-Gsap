import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const getGap = () => (window.innerWidth < 768 ? 75 : 250);

const useHeroAnimation = (containerRef) => {
  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".image-card");
      const gap = getGap();
      const xPositions = [-2, -1, 0, 1, 2].map((position) => position * gap);
      const yPositions = [10, -10, 0, -10, 10];
      const rotations = [-5, -3, 0, 3, 5];

      gsap.set(cards, {
        xPercent: -50,
        yPercent: -50,
        x: 0,
        y: 120,
        rotation: 0,
        scale: 0.8,
        opacity: 0,
      });

      gsap.set(".product-strip", { autoAlpha: 0, y: 50 });
      gsap.set(".carousel-controls", { autoAlpha: 0 });
      gsap.set(".carousel-bgimage", { autoAlpha: 0 });
      gsap.set(".hero-background", {
        scaleY: 0,
        transformOrigin: "50% 100%",
      });

      const intro = gsap.timeline();

      intro
        .from(".logo", {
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
          "-=0.3",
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
          "-=0.4",
        )
        .to(cards, {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 1,
          ease: "back.out(1.7)",
        });

      const scrollTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=1400",
          scrub: 1.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      scrollTimeline.to(cards, {
        x: (index) => xPositions[index],
        y: (index) => yPositions[index] - 70,
        rotation: (index) => rotations[index],
        duration: 1,
        ease: "power2.out",
      });

      scrollTimeline.to(
        ".hero-background",
        {
          scaleY: 1,
          duration: 2.8,
          ease: "none",
        },
        0,
      );
      scrollTimeline.to(
        ".carousel-photo",
        { autoAlpha: 0, duration: 0.8, ease: "none" },
        2.8,
      );
      scrollTimeline.to(
        ".carousel-bgimage",
        { autoAlpha: 1, duration: 0.8, ease: "none" },
        "<",
      );
      scrollTimeline.to(
        ".theme-text",
        { color: "#111111", duration: 1.4, ease: "none" },
        "<",
      );
      scrollTimeline.to(
        ".nav-item",
        { borderColor: "#222222", duration: 1.4, ease: "none" },
        "<",
      );
      scrollTimeline.from(
        ".description",
        { color: "#666666", opacity: 1, duration: 1.4, ease: "none" },
        "<",
      );
      scrollTimeline.to(
        ".carousel-controls",
        { duration: 0.5 },
        "<",
      );

      scrollTimeline.to(".hero-title", {
        color: "#111111",
        opacity: 0,
        duration: 0.5,
        ease: "none",
      });

      scrollTimeline.to(".product-strip", {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
      });
    },
    { scope: containerRef },
  );
};

export default useHeroAnimation;
