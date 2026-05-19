import gsap from "gsap";

export function createHeroSceneTimeline(root: HTMLElement) {
    const q = gsap.utils.selector(root);

    return gsap.timeline({ defaults: { ease: "none" } })
        .to(q('[data-motion-el="hero-top-desc"]'), {
            yPercent: -26,
            xPercent: -4,
        }, 0)
        .to(q('[data-motion-el="author-info"]'), {
            yPercent: -18,
            xPercent: 5,
        }, 0)
        .to(q('[data-motion-el="hero-title-line-1"]'), {
            yPercent: -42,
            xPercent: -3,
        }, 0)
        .to(q('[data-motion-el="hero-title-line-2"]'), {
            yPercent: -30,
            xPercent: 4,
        }, 0)
        .to(q('[data-motion-el="hero-cta"]'), {
            yPercent: -22,
            xPercent: 6,
        }, 0);
}

export function createHeroDepthTimeline(root: HTMLElement) {
    void root;

    return gsap.timeline({ defaults: { ease: "power1.out" } });
}

export function createHeroTextDriftTimeline(root: HTMLElement) {
    const q = gsap.utils.selector(root);

    return gsap.timeline({ defaults: { ease: "none" } })
        .to(q('[data-motion-el="hero-copy-primary"]'), { xPercent: -8 }, 0)
        .to(q('[data-motion-el="hero-copy-secondary"]'), { xPercent: 8 }, 0);
}
