"use client";

import { useEffect } from "react";

export default function ScrollObserver() {
  useEffect(() => {
    const scrollElements = document.querySelectorAll<HTMLElement>(".scroll-slide-down");

    const elementInView = (el: HTMLElement, dividend = 1.1) => {
      const elementTop = el.getBoundingClientRect().top;
      return (
        elementTop <=
        (window.innerHeight || document.documentElement.clientHeight) / dividend
      );
    };

    const handleScrollAnimation = () => {
      scrollElements.forEach((el) => {
        if (elementInView(el)) {
          el.classList.add("is-visible");
        }
      });
    };

    window.addEventListener("scroll", handleScrollAnimation);
    handleScrollAnimation();

    return () => window.removeEventListener("scroll", handleScrollAnimation);
  }, []);

  return null;
}
