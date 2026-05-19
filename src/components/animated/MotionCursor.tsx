import { useEffect, useRef } from "react";

const interactiveSelector = [
    "a",
    "button",
    ".theme-btn",
    ".feature-project",
    ".service-box",
    ".pricing-box",
    ".team-member-box",
    ".testimonial-box",
].join(",");

const MotionCursor = () => {
    const dotRef = useRef<HTMLDivElement | null>(null);
    const ringRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const dot = dotRef.current;
        const ring = ringRef.current;

        if (!dot || !ring) return;

        document.body.classList.add("has-motion-cursor");

        let frameId = 0;
        let targetX = window.innerWidth / 2;
        let targetY = window.innerHeight / 2;
        let dotX = targetX;
        let dotY = targetY;
        let ringX = targetX;
        let ringY = targetY;
        let isVisible = false;

        const setCursorVisibility = (visible: boolean) => {
            if (isVisible === visible) return;
            isVisible = visible;
            dot.classList.toggle("is-visible", visible);
            ring.classList.toggle("is-visible", visible);
        };

        const animate = () => {
            dotX += (targetX - dotX) * 0.55;
            dotY += (targetY - dotY) * 0.55;
            ringX += (targetX - ringX) * 0.18;
            ringY += (targetY - ringY) * 0.18;

            dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;
            ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

            frameId = window.requestAnimationFrame(animate);
        };

        const handleMouseMove = (event: MouseEvent) => {
            targetX = event.clientX;
            targetY = event.clientY;
            setCursorVisibility(true);

            const target = event.target;
            const isInteractive = target instanceof Element && Boolean(target.closest(interactiveSelector));
            dot.classList.toggle("is-hovering", isInteractive);
            ring.classList.toggle("is-hovering", isInteractive);

            if (!frameId) frameId = window.requestAnimationFrame(animate);
        };

        const handleMouseDown = () => {
            dot.classList.add("is-pressed");
            ring.classList.add("is-pressed");
        };

        const handleMouseUp = () => {
            dot.classList.remove("is-pressed");
            ring.classList.remove("is-pressed");
        };

        const handleMouseLeave = () => {
            setCursorVisibility(false);
        };

        document.addEventListener("mousemove", handleMouseMove, { passive: true, capture: true });
        document.addEventListener("mousedown", handleMouseDown, { capture: true });
        document.addEventListener("mouseup", handleMouseUp, { capture: true });
        document.documentElement.addEventListener("mouseleave", handleMouseLeave);

        frameId = window.requestAnimationFrame(animate);

        return () => {
            document.body.classList.remove("has-motion-cursor");
            document.removeEventListener("mousemove", handleMouseMove, { capture: true });
            document.removeEventListener("mousedown", handleMouseDown, { capture: true });
            document.removeEventListener("mouseup", handleMouseUp, { capture: true });
            document.documentElement.removeEventListener("mouseleave", handleMouseLeave);

            if (frameId) window.cancelAnimationFrame(frameId);
        };
    }, []);

    return (
        <>
            <div ref={ringRef} className="motion-cursor motion-cursor--ring" aria-hidden="true" />
            <div ref={dotRef} className="motion-cursor motion-cursor--dot" aria-hidden="true" />
        </>
    );
};

export default MotionCursor;
