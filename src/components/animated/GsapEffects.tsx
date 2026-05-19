import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const revealSelectors = [
    ".service-sec .section-header:not(.effectFade)",
    ".service-lists-header",
    ".service-box:not(.effectFade)",
    ".feature-project .img-box",
    ".feature-project-infos",
    ".feature-more-btn-wrap",
    ".pricing-sec .section-header",
    ".pricing_nav_wrap",
    ".pricing-box",
    ".testimonial-sec .section-header",
    ".testimonial-box",
    ".faq-sec .section-header",
    ".faq-item",
    ".contact-sec .contact-content > p",
    ".contact-form .input-group",
    ".contact-sec .img-box",
    ".our-partner-sec li",
    ".footer-area .footer-widget",
].join(",");

const GsapEffects = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduceMotion) {
            gsap.set(".effectFade, .scroll-reveal-item", { autoAlpha: 1, clearProps: "transform,clipPath,filter" });
            return;
        }

        const interactionCleanups: Array<() => void> = [];

        const ctx = gsap.context(() => {

            // ── Page-Enter "WOW" Animation ──
            const heroSec = document.querySelector<HTMLElement>('.hero-sec');

            if (heroSec) {
                const heroVideo = heroSec.querySelector<HTMLElement>('.hero-video');
                const heroTop = heroSec.querySelector<HTMLElement>('.hero-top');
                const heroBottom = heroSec.querySelector<HTMLElement>('.hero-bottom');
                const header = document.querySelector<HTMLElement>('.header-menu-wrap');

                // Hide everything initially to prevent flash
                gsap.set([heroVideo, heroTop, heroBottom, header].filter(Boolean), { autoAlpha: 0 });

                if (heroVideo) {
                    gsap.fromTo(heroVideo,
                        { filter: 'brightness(0) blur(20px)', autoAlpha: 0 },
                        { filter: 'brightness(1) blur(0px)', autoAlpha: 1, duration: 2, ease: 'expo.out', delay: 0.1 }
                    );
                }

                if (header) {
                    gsap.fromTo(header,
                        { y: -80, autoAlpha: 0 },
                        { y: 0, autoAlpha: 1, duration: 1, ease: 'power4.out', delay: 0.6 }
                    );
                }

                const enterTl = gsap.timeline({ delay: 0.4 });

                if (heroTop) {
                    gsap.set(heroTop, { autoAlpha: 0, x: -30, filter: 'blur(10px)' });
                    enterTl.to(heroTop, {
                        autoAlpha: 1, x: 0, filter: 'blur(0px)',
                        duration: 1.2, ease: 'expo.out'
                    }, 0.2);
                }

                if (heroBottom) {
                    gsap.set(heroBottom, { autoAlpha: 1 });
                    const headings = heroBottom.querySelectorAll('h2');
                    const btn = heroBottom.querySelector('.theme-btn');

                    headings.forEach((h2) => {
                        const text = h2.textContent || "";
                        if (text.length > 0 && !h2.querySelector('.enter-char')) {
                            h2.innerHTML = text.split("").map(char =>
                                `<span class="enter-char" style="display:inline-block; min-width:0.12em">${char === " " ? "&nbsp;" : char}</span>`
                            ).join("");
                        }
                    });

                    const chars = heroBottom.querySelectorAll('.enter-char');
                    if (chars.length > 0) {
                        gsap.set(chars, { autoAlpha: 0, y: 24, scale: 0.9, filter: 'blur(8px)' });
                        enterTl.to(chars, {
                            autoAlpha: 1, y: 0, scale: 1, filter: 'blur(0px)',
                            duration: 1,
                            stagger: { each: 0.02, from: "start" },
                            ease: 'power4.out'
                        }, 0.4);
                    }

                    if (btn) {
                        gsap.set(btn, { autoAlpha: 0, y: 30, filter: 'blur(6px)' });
                        enterTl.to(btn, {
                            autoAlpha: 1, y: 0, filter: 'blur(0px)',
                            duration: 0.8, ease: 'power3.out'
                        }, 1.2);
                    }
                }
            }
            // ─────────────────────────────────────────────────────────────

            const fadeElements = gsap.utils.toArray<HTMLElement>(".effectFade");

            fadeElements.forEach((el) => {
                const fromVars: gsap.TweenVars = { autoAlpha: 0 };

                if (el.classList.contains("fadeUp")) fromVars.y = 56;
                if (el.classList.contains("fadeDown")) fromVars.y = -56;
                if (el.classList.contains("fadeLeft")) fromVars.x = -56;
                if (el.classList.contains("fadeRight")) fromVars.x = 56;
                if (el.classList.contains("fadeZoom")) fromVars.scale = 0.88;
                if (el.classList.contains("fadeRotateX")) {
                    fromVars.rotationX = 45;
                    fromVars.yPercent = 70;
                    fromVars.transformOrigin = "top center -50";
                }

                gsap.fromTo(
                    el,
                    fromVars,
                    {
                        autoAlpha: 1,
                        x: 0,
                        y: 0,
                        yPercent: 0,
                        scale: 1,
                        rotationX: 0,
                        duration: 1.05,
                        delay: Number(el.dataset.delay || 0),
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: el,
                            start: el.classList.contains("view-visible") ? "top 102%" : "top 88%",
                            toggleActions: "play none none none",
                        },
                    }
                );
            });

            const aboutSection = document.querySelector<HTMLElement>(".about-sec");
            if (aboutSection && aboutSection.dataset.localMotion !== "about-v1") {
                const aboutSubtitle = aboutSection.querySelector(".section-subtitle");
                const aboutTitle = aboutSection.querySelector(".section-title");
                const aboutWords = aboutSection.querySelectorAll(".section-title .word");
                const factCards = aboutSection.querySelectorAll<HTMLElement>(".funfact-box");

                const aboutTl = gsap.timeline({
                    scrollTrigger: {
                        trigger: aboutSection,
                        start: "top 78%",
                        toggleActions: "play none none reverse",
                    },
                });

                aboutTl
                    .fromTo(
                        aboutSubtitle,
                        { autoAlpha: 0, x: -40, filter: "blur(8px)" },
                        { autoAlpha: 1, x: 0, filter: "blur(0px)", duration: 0.75, ease: "power3.out" }
                    )
                    .fromTo(
                        aboutWords.length ? aboutWords : aboutTitle,
                        { autoAlpha: 0, yPercent: 105, rotateX: 18, transformOrigin: "50% 100%" },
                        { autoAlpha: 1, yPercent: 0, rotateX: 0, duration: 0.95, stagger: 0.025, ease: "power3.out" },
                        "-=0.38"
                    )
                    .fromTo(
                        factCards,
                        {
                            autoAlpha: 0,
                            y: 82,
                            scale: 0.9,
                            rotateX: 16,
                            filter: "blur(12px)",
                            transformOrigin: "50% 100%",
                        },
                        {
                            autoAlpha: 1,
                            y: 0,
                            scale: 1,
                            rotateX: 0,
                            filter: "blur(0px)",
                            duration: 1.05,
                            stagger: { each: 0.11, from: "start" },
                            ease: "power3.out",
                        },
                        "-=0.28"
                    );

                factCards.forEach((card, index) => {
                    const overlay = card.querySelector("img.overlay");
                    const number = card.querySelector<HTMLElement>(".number");
                    const numberText = number?.childNodes[0]?.textContent || "";
                    const numberValue = Number(numberText.replace(/[^0-9.]/g, ""));

                    if (overlay) {
                        gsap.fromTo(
                            overlay,
                            { scale: 1.16, yPercent: index % 2 === 0 ? -8 : 8 },
                            {
                                scale: 1.03,
                                yPercent: index % 2 === 0 ? 8 : -8,
                                ease: "none",
                                scrollTrigger: {
                                    trigger: card,
                                    start: "top bottom",
                                    end: "bottom top",
                                    scrub: 1,
                                },
                            }
                        );
                    }

                    if (number && Number.isFinite(numberValue)) {
                        const counter = { value: 0 };
                        gsap.to(counter, {
                            value: numberValue,
                            duration: 1.4,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: card,
                                start: "top 84%",
                                once: true,
                            },
                            onUpdate: () => {
                                number.childNodes[0].textContent = `${Math.round(counter.value)}`;
                            },
                        });
                    }
                });
            }

            const revealElements = gsap.utils.toArray<HTMLElement>(revealSelectors);
            const seen = new Set<HTMLElement>();

            revealElements.forEach((el, index) => {
                if (seen.has(el) || el.classList.contains("effectFade")) return;
                seen.add(el);
                el.classList.add("scroll-reveal-item");

                const isImageMask = el.matches(".feature-project .img-box, .contact-sec .img-box");
                const isListItem = el.matches(".service-box, .pricing-box, .testimonial-box, .faq-item, .our-partner-sec li, .contact-form .input-group");
                const direction = index % 2 === 0 ? -1 : 1;

                gsap.fromTo(
                    el,
                    {
                        autoAlpha: 0,
                        y: isListItem ? 44 : 64,
                        x: el.matches(".contact-sec .img-box") ? 44 : 0,
                        scale: isImageMask ? 0.96 : 1,
                        clipPath: isImageMask ? "inset(12% 8% 12% 8% round 18px)" : "inset(0% 0% 0% 0%)",
                        filter: isListItem ? "blur(10px)" : "blur(0px)",
                    },
                    {
                        autoAlpha: 1,
                        x: 0,
                        y: 0,
                        scale: 1,
                        clipPath: "inset(0% 0% 0% 0% round 0px)",
                        filter: "blur(0px)",
                        duration: isListItem ? 0.95 : 1.15,
                        delay: Math.min((index % 4) * 0.045, 0.16),
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 86%",
                            end: "bottom 16%",
                            toggleActions: "play none none reverse",
                        },
                    }
                );

                if (isImageMask) {
                    const img = el.querySelector("img");
                    if (img) {
                        gsap.fromTo(
                            img,
                            { scale: 1.12, yPercent: direction * -4 },
                            {
                                scale: 1.02,
                                yPercent: direction * 4,
                                ease: "none",
                                scrollTrigger: {
                                    trigger: el,
                                    start: "top bottom",
                                    end: "bottom top",
                                    scrub: 0.9,
                                },
                            }
                        );
                    }
                }
            });

            gsap.utils.toArray<HTMLElement>(".section-title").forEach((title) => {
                if (title.closest(".hero-bottom")) return;

                gsap.fromTo(
                    title,
                    { backgroundPosition: "100% 50%" },
                    {
                        backgroundPosition: "0% 50%",
                        ease: "none",
                        scrollTrigger: {
                            trigger: title,
                            start: "top 82%",
                            end: "bottom 34%",
                            scrub: true,
                        },
                    }
                );
            });

            const textElements = gsap.utils.toArray<HTMLElement>(".text-color-change");

            textElements.forEach((el) => {
                const originalText = el.textContent || "";
                if (!originalText.trim()) return;
                el.dataset.originalText = originalText;
                el.innerHTML = "";

                originalText.split(" ").forEach((word, wordIndex, words) => {
                    const wordSpan = document.createElement("span");
                    wordSpan.className = "word-wrapper";

                    word.split("").forEach((char) => {
                        const charSpan = document.createElement("span");
                        charSpan.className = "char-wrapper";
                        charSpan.textContent = char;
                        wordSpan.appendChild(charSpan);
                    });

                    el.appendChild(wordSpan);

                    if (wordIndex < words.length - 1) {
                        el.appendChild(document.createTextNode(" "));
                    }
                });

                const chars = el.querySelectorAll(".char-wrapper");
                gsap.set(chars, { color: "rgba(255, 255, 255, 0.28)" });
                gsap.to(chars, {
                    color: "#ffffff",
                    stagger: { each: 0.025, from: "start" },
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 76%",
                        end: "bottom 18%",
                        scrub: true,
                    },
                });
            });

            gsap.utils.toArray<HTMLElement>(".animate-box").forEach((el) => {
                gsap.fromTo(
                    el,
                    { x: -180, y: -60, scale: 0.82, autoAlpha: 0 },
                    {
                        x: 0,
                        y: 0,
                        scale: 1,
                        autoAlpha: 1,
                        duration: 1.25,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 82%",
                            toggleActions: "play none none reverse",
                        },
                    }
                );
            });

            gsap.utils.toArray<HTMLElement>(".pricing-sec .shape_img, .faq-sec .shape_img").forEach((el, index) => {
                gsap.to(el, {
                    yPercent: index % 2 === 0 ? -18 : 18,
                    rotate: index % 2 === 0 ? 5 : -5,
                    ease: "none",
                    scrollTrigger: {
                        trigger: el.parentElement || el,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 1.2,
                    },
                });
            });

            gsap.utils.toArray<HTMLElement>(".service-box, .pricing-box, .funfact-box").forEach((el) => {
                const handlePointerMove = (event: PointerEvent) => {
                    const rect = el.getBoundingClientRect();
                    const x = ((event.clientX - rect.left) / rect.width) * 100;
                    const y = ((event.clientY - rect.top) / rect.height) * 100;
                    el.style.setProperty("--hover-x", `${x}%`);
                    el.style.setProperty("--hover-y", `${y}%`);
                };

                const handlePointerEnter = () => {
                    if (el.classList.contains("service-box")) {
                        el.parentElement?.querySelectorAll(".service-box").forEach((item) => {
                            if (item !== el) item.classList.remove("active");
                        });
                        el.classList.add("active");
                    }
                };

                const handlePointerLeave = () => {
                    el.style.removeProperty("--hover-x");
                    el.style.removeProperty("--hover-y");
                };

                el.addEventListener("pointermove", handlePointerMove);
                el.addEventListener("pointerenter", handlePointerEnter);
                el.addEventListener("pointerleave", handlePointerLeave);

                interactionCleanups.push(() => {
                    el.removeEventListener("pointermove", handlePointerMove);
                    el.removeEventListener("pointerenter", handlePointerEnter);
                    el.removeEventListener("pointerleave", handlePointerLeave);
                });
            });

            ScrollTrigger.refresh();
        });

        return () => {
            interactionCleanups.forEach((cleanup) => cleanup());
            document.querySelectorAll<HTMLElement>(".text-color-change").forEach((el) => {
                if (el.dataset.originalText) {
                    el.textContent = el.dataset.originalText;
                }
            });
            ctx.revert();
        };
    }, [pathname]);

    return null;
};

export default GsapEffects;
