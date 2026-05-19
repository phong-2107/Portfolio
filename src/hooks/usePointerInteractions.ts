import { useEffect } from "react";

const interactiveSelector = [
    ".theme-btn",
    ".header-menu-wrap a",
    ".notch-bar-menu-wrap a",
    ".service-box",
    ".feature-project",
    ".pricing-box",
    ".team-member-box",
    ".testimonial-box",
].join(",");

const resetVars = (element: HTMLElement) => {
    element.style.setProperty("--motion-x", "0px");
    element.style.setProperty("--motion-y", "0px");
    element.style.setProperty("--motion-tilt-x", "0deg");
    element.style.setProperty("--motion-tilt-y", "0deg");
    element.style.setProperty("--motion-scale", "1");
};

const getMotionConfig = (element: HTMLElement) => {
    const isSmallTarget = element.matches(".theme-btn, .header-menu-wrap a, .notch-bar-menu-wrap a");

    return {
        strength: isSmallTarget ? 8 : 14,
        scale: isSmallTarget ? 1.04 : 1.025,
        tilt: isSmallTarget ? 0 : 5,
    };
};

export function usePointerInteractions() {
    useEffect(() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (reduceMotion) return;

        let activeElement: HTMLElement | null = null;
        let activeRect: DOMRect | null = null;
        let frameId = 0;
        let nextX = 0;
        let nextY = 0;

        const clearActiveElement = () => {
            if (!activeElement) return;

            activeElement.classList.remove("motion-hover", "is-pointer-active");
            resetVars(activeElement);
            activeElement = null;
            activeRect = null;

            if (frameId) {
                window.cancelAnimationFrame(frameId);
                frameId = 0;
            }
        };

        const apply = () => {
            frameId = 0;

            if (!activeElement || !activeRect) return;

            const { strength, tilt } = getMotionConfig(activeElement);
            const halfWidth = activeRect.width / 2;
            const halfHeight = activeRect.height / 2;
            const normalizedX = (nextX - halfWidth) / Math.max(halfWidth, 1);
            const normalizedY = (nextY - halfHeight) / Math.max(halfHeight, 1);

            activeElement.style.setProperty("--motion-x", `${normalizedX * strength}px`);
            activeElement.style.setProperty("--motion-y", `${normalizedY * strength}px`);
            activeElement.style.setProperty("--motion-tilt-x", `${normalizedY * -tilt}deg`);
            activeElement.style.setProperty("--motion-tilt-y", `${normalizedX * tilt}deg`);
        };

        const activate = (element: HTMLElement, event: MouseEvent) => {
            if (activeElement !== element) {
                clearActiveElement();
                activeElement = element;
                activeElement.classList.add("motion-hover", "is-pointer-active");
                activeElement.style.setProperty("--motion-scale", String(getMotionConfig(activeElement).scale));
            }

            activeRect = activeElement.getBoundingClientRect();
            nextX = event.clientX - activeRect.left;
            nextY = event.clientY - activeRect.top;

            if (!frameId) frameId = window.requestAnimationFrame(apply);
        };

        const handleMouseMove = (event: MouseEvent) => {
            const target = event.target;
            if (!(target instanceof Element)) return;

            const element = target.closest<HTMLElement>(interactiveSelector);
            if (!element) {
                clearActiveElement();
                return;
            }

            activate(element, event);
        };

        const handleMouseOut = (event: MouseEvent) => {
            if (!activeElement) return;

            const relatedTarget = event.relatedTarget;
            if (relatedTarget instanceof Node && activeElement.contains(relatedTarget)) return;

            clearActiveElement();
        };

        document.addEventListener("mousemove", handleMouseMove, { passive: true, capture: true });
        document.addEventListener("mouseout", handleMouseOut, { capture: true });
        window.addEventListener("blur", clearActiveElement);

        return () => {
            document.removeEventListener("mousemove", handleMouseMove, { capture: true });
            document.removeEventListener("mouseout", handleMouseOut, { capture: true });
            window.removeEventListener("blur", clearActiveElement);
            clearActiveElement();
        };
    }, []);
}
