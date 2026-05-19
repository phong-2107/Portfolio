import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    createAboutParallaxTimeline,
    createAboutRevealTimeline,
    createFactNumberTimeline,
} from "./AboutV1.timeline";

gsap.registerPlugin(ScrollTrigger);

export function useAboutV1Motion(rootRef: RefObject<HTMLElement | null>) {
    useLayoutEffect(() => {
        const root = rootRef.current;
        if (!root) return;

        let cleanup: (() => void) | undefined;

        const ctx = gsap.context(() => {
            const q = gsap.utils.selector(root);
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const cleanups: Array<() => void> = [];
            const triggers: ScrollTrigger[] = [];

            if (reduceMotion) {
                gsap.set(q('[data-motion-el], .funfact-box, .overlay'), {
                    autoAlpha: 1,
                    clearProps: "transform,filter",
                });
                return;
            }

            triggers.push(ScrollTrigger.create({
                animation: createAboutRevealTimeline(root),
                trigger: root,
                start: "top 78%",
                end: "bottom 38%",
                toggleActions: "play none none reverse",
            }));

            triggers.push(ScrollTrigger.create({
                animation: createAboutParallaxTimeline(root),
                trigger: root,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.1,
            }));

            triggers.push(ScrollTrigger.create({
                animation: createFactNumberTimeline(root),
                trigger: root,
                start: "top 72%",
                once: true,
            }));

            gsap.utils.toArray<HTMLElement>(q('[data-motion-el="fact-list"] .funfact-box a')).forEach((link) => {
                const xTo = gsap.quickTo(link, "x", {
                    duration: 0.45,
                    ease: "power3.out",
                });
                const yTo = gsap.quickTo(link, "y", {
                    duration: 0.45,
                    ease: "power3.out",
                });

                const handlePointerMove = (event: PointerEvent) => {
                    const rect = link.getBoundingClientRect();
                    const x = event.clientX - rect.left - rect.width / 2;
                    const y = event.clientY - rect.top - rect.height / 2;

                    xTo(x * 0.32);
                    yTo(y * 0.32);
                };

                const handlePointerLeave = () => {
                    xTo(0);
                    yTo(0);
                };

                link.addEventListener("pointermove", handlePointerMove);
                link.addEventListener("pointerleave", handlePointerLeave);
                link.addEventListener("blur", handlePointerLeave);

                cleanups.push(() => {
                    link.removeEventListener("pointermove", handlePointerMove);
                    link.removeEventListener("pointerleave", handlePointerLeave);
                    link.removeEventListener("blur", handlePointerLeave);
                    gsap.killTweensOf(link);
                });
            });

            ScrollTrigger.refresh();

            cleanup = () => {
                cleanups.forEach((cleanup) => cleanup());
                triggers.forEach((trigger) => trigger.kill());
            };
        }, root);

        return () => {
            cleanup?.();
            ctx.revert();
        };
    }, [rootRef]);
}
