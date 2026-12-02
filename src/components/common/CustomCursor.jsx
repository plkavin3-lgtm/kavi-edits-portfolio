import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const CustomCursor = () => {
  const dotRef = useRef(null);
  const badgeRef = useRef(null);
  const [isHoverPlay, setIsHoverPlay] = useState(false);

  useEffect(() => {
    // Create quick setters for smooth movement
    const moveDot = gsap.quickTo(dotRef.current, "x", { duration: 0.2, ease: "power3.out" });
    const moveDotY = gsap.quickTo(dotRef.current, "y", { duration: 0.2, ease: "power3.out" });
    const moveBadge = gsap.quickTo(badgeRef.current, "x", { duration: 0.2, ease: "power3.out" });
    const moveBadgeY = gsap.quickTo(badgeRef.current, "y", { duration: 0.2, ease: "power3.out" });

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      moveDot(clientX - 8); // offset to center the dot (assuming 16px size)
      moveDotY(clientY - 8);
      if (isHoverPlay) {
        moveBadge(clientX - 30); // adjust badge position
        moveBadgeY(clientY - 20);
      }
    };

    const handleEnterPlay = () => setIsHoverPlay(true);
    const handleLeavePlay = () => setIsHoverPlay(false);

    document.addEventListener("mousemove", handleMouseMove);
    // delegate hover events for elements with data-cursor="play"
    document.querySelectorAll('[data-cursor="play"]').forEach((el) => {
      el.addEventListener("mouseenter", handleEnterPlay);
      el.addEventListener("mouseleave", handleLeavePlay);
    });

    // Cleanup on unmount
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.querySelectorAll('[data-cursor="play"]').forEach((el) => {
        el.removeEventListener("mouseenter", handleEnterPlay);
        el.removeEventListener("mouseleave", handleLeavePlay);
      });
    };
  }, [isHoverPlay]);

  // Styles are defined via Tailwind classes; inline style objects are avoided.
  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 w-4 h-4 bg-white rounded-full opacity-80 z-50"
      ></div>

      {/* PLAY REEL badge */}
      {isHoverPlay && (
        <div
          ref={badgeRef}
          className="pointer-events-none fixed top-0 left-0 bg-red-600 text-white text-xs font-medium py-1 px-3 rounded-full z-50"
        >
          PLAY REEL
        </div>
      )}
    </>
  );
};

export default CustomCursor;
