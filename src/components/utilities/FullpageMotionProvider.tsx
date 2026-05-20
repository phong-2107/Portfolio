import React from "react";
import ReactFullpage from "@fullpage/react-fullpage";
import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(CustomEase);

const ease = CustomEase.create(
  "liquid-reveal",
  "M0,0 C0.52,0.01 0.16,1 1,1",
);

const opts = {
  autoScrolling: true,
  scrollOverflow: false,
  scrollingSpeed: 1300,
  easingcss3: "cubic-bezier(.70,0,.30,1)",
  anchors: ["hero", "about", "services", "feature", "awards", "team", "price", "testimonial", "contact", "partner", "footer"],
  credits: { enabled: false },
  licenseKey: "gplv3-license",
};

export function FullpageMotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const activeTimelines = React.useRef<gsap.core.Timeline[]>([]);

  const runSectionEnter = React.useCallback((anchor: string, direction: "up" | "down") => {
    activeTimelines.current.forEach((timeline) => timeline.kill());
    activeTimelines.current = animateSectionEnter(anchor, direction);
  }, []);

  React.useEffect(() => {
    const initialAnchor = opts.anchors[0];

    updateBodyTheme(initialAnchor);
    const frameId = requestAnimationFrame(() => runSectionEnter(initialAnchor, "down"));

    return () => {
      cancelAnimationFrame(frameId);
      activeTimelines.current.forEach((timeline) => timeline.kill());
      activeTimelines.current = [];
      gsap.killTweensOf([
        ".anime",
        ".rounded__div__down",
        ".rounded__div__up",
      ]);
      document.body.style.pointerEvents = "";
      document.body.classList.remove("darkGradient", "lightGradient");
    };
  }, [runSectionEnter]);

  function onLeave(_origin: any, destination: any, direction: "up" | "down") {
    document.body.style.pointerEvents = "none";
    runSectionEnter(destination.anchor, direction);
    updateBodyTheme(destination.anchor);
  }

  function afterLoad() {
    document.body.style.pointerEvents = "";
  }

  return (
    <ReactFullpage
      {...opts}
      onLeave={onLeave}
      afterLoad={afterLoad}
      render={() => <ReactFullpage.Wrapper>{children}</ReactFullpage.Wrapper>}
    />
  );
}

function updateBodyTheme(anchor: string) {
  const darkAnchors = ["hero", "services", "awards", "price", "contact"];
  if (darkAnchors.includes(anchor)) {
    document.body.classList.add("darkGradient");
    document.body.classList.remove("lightGradient");
  } else {
    document.body.classList.add("lightGradient");
    document.body.classList.remove("darkGradient");
  }
}

function animateSectionEnter(anchor: string, direction: "up" | "down") {
  const isDown = direction === "down";
  const initialY = isDown ? "30vh" : "-30vh";
  const stagger = isDown ? 0.1 : -0.08;
  const bulge = isDown ? "rounded__div__down" : "rounded__div__up";
  const flex = window.innerWidth > 540 ? 17 : 5;
  const animeSelector = `.${anchor} .anime`;
  const bulgeSelector = `.${anchor} .${bulge}`;
  const animeTargets = gsap.utils.toArray<HTMLElement>(animeSelector);
  const bulgeTargets = gsap.utils.toArray<HTMLElement>(bulgeSelector);
  const timelines: gsap.core.Timeline[] = [];

  gsap.killTweensOf([...animeTargets, ...bulgeTargets]);

  if (bulgeTargets.length > 0) {
    const bulgeTimeline = gsap
      .timeline()
      .from(bulgeTargets, { duration: 0.1 })
      .fromTo(
        bulgeTargets,
        { height: `${flex}vh` },
        {
          height: "0vh",
          duration: 1.2,
          ease,
        },
      );
    timelines.push(bulgeTimeline);
  }

  if (animeTargets.length > 0) {
    const revealTimeline = gsap
      .timeline()
      .from(animeTargets, { duration: 0.3 })
      .fromTo(
        animeTargets,
        { y: initialY, autoAlpha: 0 },
        {
          y: "0vh",
          autoAlpha: 1,
          duration: 1.1,
          stagger,
          ease,
        },
      );
    timelines.push(revealTimeline);
  }

  return timelines;
}
