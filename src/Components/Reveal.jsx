import React from "react";
import useReveal from "../hooks/useReveal";

/**
 * Wraps children in a subtle fade/rise-in-on-scroll animation.
 * delay is in milliseconds, for staggering multiple children.
 */
const Reveal = ({ children, delay = 0, className = "" }) => {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
};

export default Reveal;
