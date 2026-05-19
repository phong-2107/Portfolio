import gsap from "gsap";

export function createAboutRevealTimeline(root: HTMLElement) {
    const q = gsap.utils.selector(root);

    return gsap.timeline({
        defaults: {
            ease: "expo.out",
            duration: 1.15,
        },
    })
        .fromTo(q('[data-motion-el="about-subtitle"]'), {
            autoAlpha: 0,
            yPercent: 120,
            filter: "blur(14px)",
        }, {
            autoAlpha: 1,
            yPercent: 0,
            filter: "blur(0px)",
        }, 0)
        .fromTo(q('[data-motion-el="about-header"] .section-title'), {
            autoAlpha: 0,
            yPercent: 34,
            scale: 0.96,
            filter: "blur(16px)",
        }, {
            autoAlpha: 1,
            yPercent: 0,
            scale: 1,
            filter: "blur(0px)",
        }, 0.12)
        .fromTo(q('[data-motion-el="fact-list"] .funfact-box'), {
            autoAlpha: 0,
            y: 120,
            scale: 0.86,
            rotateX: 16,
            filter: "blur(18px)",
            transformOrigin: "50% 100%",
        }, {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            filter: "blur(0px)",
            stagger: {
                each: 0.11,
                from: "start",
            },
            duration: 1.2,
            ease: "power3.out",
        }, 0.28);
}

export function createAboutParallaxTimeline(root: HTMLElement) {
    const q = gsap.utils.selector(root);

    return gsap.timeline({
        defaults: {
            ease: "none",
        },
    })
        .fromTo(q('[data-motion-el="fact-list"] .funfact-box:nth-child(odd) .overlay'), {
            yPercent: -16,
            scale: 1.18,
        }, {
            yPercent: 16,
            scale: 1.03,
        }, 0)
        .fromTo(q('[data-motion-el="fact-list"] .funfact-box:nth-child(even) .overlay'), {
            yPercent: 16,
            scale: 1.18,
        }, {
            yPercent: -16,
            scale: 1.03,
        }, 0)
        .to(q('[data-motion-el="about-header"]'), {
            yPercent: -18,
        }, 0);
}

export function createFactNumberTimeline(root: HTMLElement) {
    const q = gsap.utils.selector(root);
    const numbers = q('[data-motion-el="fact-list"] .number');
    const tl = gsap.timeline();

    numbers.forEach((numberEl) => {
        const number = numberEl as HTMLElement;
        const rawValue = number.childNodes[0]?.textContent || "0";
        const targetValue = Number(rawValue.replace(/[^0-9.]/g, ""));

        if (!Number.isFinite(targetValue)) return;

        const counter = { value: 0 };

        tl.to(counter, {
            value: targetValue,
            duration: 1.35,
            ease: "power2.out",
            onUpdate: () => {
                if (number.childNodes[0]) {
                    number.childNodes[0].textContent = `${Math.round(counter.value)}`;
                }
            },
        }, 0);
    });

    return tl;
}
