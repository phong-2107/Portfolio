import { type RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    createHome1AmbientTimeline,
    createHome1AwardsRiseTimeline,
    createHome1FeatureSweepTimeline,
    createHome1LayerParallaxTimeline,
    createHome1SectionRevealTimeline,
    createHome1ServiceDriftTimeline,
} from "./Home1.timeline";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const sectionSelector = [
    ".about-sec",
    ".service-sec",
    ".feature-sec",
    ".awards-sec",
    ".team-sec",
    ".pricing-sec",
    ".testimonial-sec",
    ".contact-sec",
    ".our-partner-sec",
].join(",");

const revealSelector = [
    ".about-sec .section-header",
    ".funfact-box",
    ".service-lists-header",
    ".service-box",
    ".feature-project",
    ".awards-box",
    ".team-member-box",
    ".team-cv-box",
    ".pricing_nav_wrap",
    ".pricing-box",
    ".testimonial-box",
    ".contact-content > h3",
    ".contact-content > p",
    ".contact-form .input-group",
    ".contact-sec .img-box",
    ".our-partner-sec li",
].join(",");

export function useHome1Motion(rootRef: RefObject<HTMLDivElement | null>) {
    useGSAP(() => {
        const root = rootRef.current;
        if (!root) return;

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const q = gsap.utils.selector(root);

        if (reduceMotion) {
            gsap.set(q(revealSelector), {
                autoAlpha: 1,
                clearProps: "transform,opacity,visibility",
            });
            return;
        }

        const sections = q(sectionSelector);
        const revealTargets = q(revealSelector);

        gsap.set(revealTargets, {
            willChange: "transform, opacity",
        });

        sections.forEach((section, index) => {
            const targets = Array.from(section.querySelectorAll(revealSelector));

            if (targets.length > 0) {
                ScrollTrigger.create({
                    animation: createHome1SectionRevealTimeline(targets),
                    trigger: section,
                    start: "top 82%",
                    end: "top 42%",
                    once: true,
                });
            }

            ScrollTrigger.create({
                animation: createHome1LayerParallaxTimeline(section, 0.55 + index * 0.04),
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 2.5,
            });
        });

        ScrollTrigger.create({
            animation: createHome1ServiceDriftTimeline(root),
            trigger: q(".service-sec")[0],
            start: "top bottom",
            end: "bottom top",
            scrub: 2,
        });

        ScrollTrigger.create({
            animation: createHome1FeatureSweepTimeline(root),
            trigger: q(".feature-sec")[0],
            start: "top bottom",
            end: "bottom top",
            scrub: 3,
        });

        ScrollTrigger.create({
            animation: createHome1AwardsRiseTimeline(root),
            trigger: q(".awards-sec")[0],
            start: "top 78%",
            end: "top 38%",
            scrub: 1.8,
        });

        createHome1AmbientTimeline(root);
        ScrollTrigger.refresh();
    }, {
        scope: rootRef,
        dependencies: [],
    });
}
