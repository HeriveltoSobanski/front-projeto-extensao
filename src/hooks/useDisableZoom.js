// src/hooks/useDisableZoom.js
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function useDisableZoom() {
  const location = useLocation();

  useEffect(() => {
    const routes = ["/login", "/register", "/dashboard"];
    const meta = document.querySelector('meta[name="viewport"]');

    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && ["Equal","Minus","NumpadAdd","NumpadSubtract","Digit0"].includes(e.code)) {
        e.preventDefault();
      }
    };
    const onWheel = (e) => {
      if (e.ctrlKey) e.preventDefault();
    };
    const onGesture = (e) => e.preventDefault();
    let lastTouchEnd = 0;
    const onTouchEnd = (e) => {
      const now = Date.now();
      if (now - lastTouchEnd <= 300) e.preventDefault();
      lastTouchEnd = now;
    };

    if (routes.includes(location.pathname)) {
      meta?.setAttribute("content", "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no");
      document.addEventListener("keydown", onKey, { passive: false });
      document.addEventListener("wheel", onWheel, { passive: false });
      document.addEventListener("gesturestart", onGesture, { passive: false });
      document.addEventListener("gesturechange", onGesture, { passive: false });
      document.addEventListener("gestureend", onGesture, { passive: false });
      document.addEventListener("touchend", onTouchEnd, { passive: false });
    } else {
      meta?.setAttribute("content", "width=device-width, initial-scale=1");
    }

    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("wheel", onWheel);
      document.removeEventListener("gesturestart", onGesture);
      document.removeEventListener("gesturechange", onGesture);
      document.removeEventListener("gestureend", onGesture);
      document.removeEventListener("touchend", onTouchEnd);
    };
  }, [location.pathname]);
}
