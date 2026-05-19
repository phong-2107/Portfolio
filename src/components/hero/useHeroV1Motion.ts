import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    createHeroDepthTimeline,
    createHeroSceneTimeline,
    createHeroTextDriftTimeline,
} from "./HeroV1.timeline";

gsap.registerPlugin(ScrollTrigger);

export function useHeroV1Motion(rootRef: RefObject<HTMLElement | null>) {
    useLayoutEffect(() => {
        const root = rootRef.current;
        if (!root) return;

        let cleanup: (() => void) | undefined;

        const ctx = gsap.context(() => {
            const triggers: ScrollTrigger[] = [];
            const q = gsap.utils.selector(root);

            gsap.set(q('[data-motion-el="hero-video"], [data-motion-el="hero-top"], [data-motion-el="hero-bottom"]'), {
                autoAlpha: 1,
            });

            triggers.push(ScrollTrigger.create({
                animation: createHeroSceneTimeline(root),
                trigger: root,
                start: "top top",
                end: "bottom top",
                scrub: 3,
            }));

            triggers.push(ScrollTrigger.create({
                animation: createHeroDepthTimeline(root),
                trigger: root,
                start: "top top",
                end: "70% top",
                scrub: 2,
            }));

            triggers.push(ScrollTrigger.create({
                animation: createHeroTextDriftTimeline(root),
                trigger: root,
                start: "top top",
                end: "bottom 35%",
                scrub: 1,
            }));

            ScrollTrigger.refresh();

            cleanup = () => {
                triggers.forEach((trigger) => trigger.kill());
            };
        }, root);

        return () => {
            cleanup?.();
            ctx.revert();
        };
    }, [rootRef]);
}
