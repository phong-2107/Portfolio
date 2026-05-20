import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { HOME_ANCHOR, scrollToHomeTop } from "./scrollNavigation";

const homeAnchors = [
  "hero",
  "about",
  "services",
  "feature",
  "awards",
  "team",
  "price",
  "testimonial",
  "contact",
  "partner",
  "footer",
];

export function ScrollToTopButton() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateState = () => {
      if (location.pathname === "/") {
        const activeAnchor =
          window.fullpage_api?.getActiveSection?.().anchor ||
          window.location.hash.replace("#", "") ||
          HOME_ANCHOR;
        const activeIndex = Math.max(homeAnchors.indexOf(activeAnchor), 0);

        setIsVisible(activeAnchor !== HOME_ANCHOR && activeIndex > 0);
        setProgress(activeIndex / (homeAnchors.length - 1));
        return;
      }

      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      setIsVisible(scrollTop > 280);
      setProgress(scrollHeight > 0 ? Math.min(scrollTop / scrollHeight, 1) : 0);
    };

    updateState();

    window.addEventListener("scroll", updateState, { passive: true });
    window.addEventListener("hashchange", updateState);
    window.addEventListener("resize", updateState, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateState);
      window.removeEventListener("hashchange", updateState);
      window.removeEventListener("resize", updateState);
    };
  }, [location.pathname, location.hash]);

  const handleClick = () => {
    if (location.pathname === "/") {
      scrollToHomeTop();
      return;
    }

    navigate("/");
  };

  return (
    <button
      className={`to-top-orbit ${isVisible ? "active" : ""}`}
      style={{ "--to-top-progress": progress } as CSSProperties}
      type="button"
      aria-label="Scroll to top"
      onClick={handleClick}
    >
      <span className="to-top-orbit__ring" aria-hidden="true" />
      <span className="to-top-orbit__icon" aria-hidden="true">
        <i className="las la-arrow-up" />
      </span>
      <span className="to-top-orbit__label">Top</span>
    </button>
  );
}
