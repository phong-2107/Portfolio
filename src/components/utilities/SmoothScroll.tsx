import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SmoothScroll = () => {
    const progressRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduceMotion) return;

        const lenis = new Lenis({
            duration: 1.25,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            wheelMultiplier: 0.86,
            touchMultiplier: 1.15,
        });

        lenis.on("scroll", ({ progress }: { progress: number }) => {
            if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${progress})`;
            }
            ScrollTrigger.update();
        });

        let frameId = 0;
        const raf = (time: number) => {
            lenis.raf(time);
            frameId = window.requestAnimationFrame(raf);
        };

        frameId = window.requestAnimationFrame(raf);

        return () => {
            window.cancelAnimationFrame(frameId);
            lenis.destroy();
        };
    }, []);

    return <div className="scroll-progress" ref={progressRef} />;
};

export default SmoothScroll;
