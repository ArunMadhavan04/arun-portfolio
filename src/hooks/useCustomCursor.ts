import { useEffect, useState } from "react";

export function useCustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    // Check if the device is mobile/touch-only
    const checkDevice = () => {
      const hasTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
      setIsMobile(hasTouch);
      if (!hasTouch) {
        document.documentElement.classList.add("custom-cursor-active");
      } else {
        document.documentElement.classList.remove("custom-cursor-active");
      }
    };

    checkDevice();
    window.addEventListener("resize", checkDevice);

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Track mouse move globally
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    // Track interactions with buttons, links and clickable items
    const handleInteractStart = () => setIsHovered(true);
    const handleInteractEnd = () => setIsHovered(false);

    const addListeners = () => {
      const clickables = document.querySelectorAll(
        'a, button, [role="button"], input, select, textarea, .interactive-item'
      );
      clickables.forEach((el) => {
        el.addEventListener("mouseenter", handleInteractStart);
        el.addEventListener("mouseleave", handleInteractEnd);
      });
    };

    // Initial attachment
    addListeners();

    // Create a MutationObserver to watch for dynamic DOM changes (e.g. dynamic elements)
    const observer = new MutationObserver(() => {
      addListeners();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("resize", checkDevice);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      observer.disconnect();

      const clickables = document.querySelectorAll(
        'a, button, [role="button"], input, select, textarea, .interactive-item'
      );
      clickables.forEach((el) => {
        el.removeEventListener("mouseenter", handleInteractStart);
        el.removeEventListener("mouseleave", handleInteractEnd);
      });
    };
  }, [isVisible]);

  return { position, isHovered, isVisible: isVisible && !isMobile };
}
