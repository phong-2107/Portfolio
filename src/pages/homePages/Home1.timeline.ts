import gsap from "gsap";

export function createHome1SectionRevealTimeline(targets: Element[]) {
    return gsap.timeline({
        defaults: {
            duration: 0.9,
            ease: "power3.out",
        },
    }).fromTo(targets, {
        autoAlpha: 0,
        y: 80,
        scale: 0.96,
    }, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        stagger: 0.08,
        clearProps: "opacity,visibility,transform",
    });
}

export function createHome1LayerParallaxTimeline(section: Element, depth = 1) {
    const q = gsap.utils.selector(section);

    return gsap.timeline({ defaults: { ease: "none" } })
        .to(q(".section-header"), {
            yPercent: -8 * depth,
        }, 0)
        .to(q(".service-box, .feature-project, .awards-box, .team-member-box, .team-cv-box, .pricing-box, .testimonial-box"), {
            yPercent: -14 * depth,
            xPercent: (_index) => (_index % 2 === 0 ? -1.6 : 1.6) * depth,
            stagger: 0.02,
        }, 0)
        .to(q(".img-box, .service-img-box, .shape_img"), {
            yPercent: -20 * depth,
            scale: 1.04,
            transformOrigin: "50% 50%",
            stagger: 0.03,
        }, 0);
}

export function createHome1ServiceDriftTimeline(root: HTMLElement) {
    const q = gsap.utils.selector(root);

    return gsap.timeline({ defaults: { ease: "none" } })
        .to(q(".service-lists-header"), {
            xPercent: -4,
        }, 0)
        .to(q(".service-box:nth-child(odd)"), {
            xPercent: -5,
        }, 0)
        .to(q(".service-box:nth-child(even)"), {
            xPercent: 5,
        }, 0);
}

export function createHome1FeatureSweepTimeline(root: HTMLElement) {
    const q = gsap.utils.selector(root);

    return gsap.timeline({ defaults: { ease: "none" } })
        .to(q(".feature-project:nth-child(odd)"), {
            xPercent: -6,
            yPercent: -8,
        }, 0)
        .to(q(".feature-project:nth-child(even)"), {
            xPercent: 6,
            yPercent: -12,
        }, 0)
        .to(q(".feature-more-btn-wrap"), {
            yPercent: -20,
        }, 0);
}

export function createHome1AwardsRiseTimeline(root: HTMLElement) {
    const q = gsap.utils.selector(root);

    return gsap.timeline({ defaults: { ease: "power2.out" } })
        .fromTo(q(".awards-box"), {
            y: 120,
            autoAlpha: 0,
        }, {
            y: 0,
            autoAlpha: 1,
            stagger: 0.06,
            clearProps: "opacity,visibility,transform",
        }, 0);
}

export function createHome1AmbientTimeline(root: HTMLElement) {
    const q = gsap.utils.selector(root);

    return gsap.timeline({
        defaults: {
            duration: 4.5,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
        },
    })
        .to(q(".pricing-sec .shape_img1"), {
            y: -24,
            x: 16,
            rotate: 2,
        }, 0)
        .to(q(".pricing-sec .shape_img2"), {
            y: 22,
            x: -14,
            rotate: -2,
        }, 0.2)
        .to(q(".testimonial-box:nth-child(odd)"), {
            y: -12,
        }, 0)
        .to(q(".testimonial-box:nth-child(even)"), {
            y: 12,
        }, 0.4)
        .to(q(".our-partner-sec li:nth-child(odd)"), {
            y: -8,
        }, 0.1)
        .to(q(".our-partner-sec li:nth-child(even)"), {
            y: 8,
        }, 0.5);
}
