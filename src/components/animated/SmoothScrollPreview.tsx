import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

type SmoothScrollPreviewProps = {
    eyebrow?: string;
    headline?: string;
    primaryCta?: string;
    primaryHref?: string;
    secondaryCta?: string;
    secondaryHref?: string;
    markers?: boolean;
};

const SmoothScrollPreview = ({
    eyebrow = "Selected Motion System",
    headline = "Experience portfolio work through a cinematic scroll preview",
    primaryCta = "View Projects",
    primaryHref = "/projects",
    secondaryCta = "Contact Me",
    secondaryHref = "/contact",
    markers = false,
}: SmoothScrollPreviewProps) => {
    const sectionRef = useRef<HTMLElement | null>(null);
    const cardRef = useRef<HTMLDivElement | null>(null);
    const contentRef = useRef<HTMLDivElement | null>(null);

    useGSAP(
        () => {
            const section = sectionRef.current;
            const card = cardRef.current;
            const content = contentRef.current;

            if (!section || !card || !content) return;

            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

            if (reduceMotion) {
                gsap.set(card, {
                    y: 0,
                    scale: 1,
                    borderRadius: "32px",
                    opacity: 1,
                    clearProps: "transform,opacity,filter,willChange",
                });
                gsap.set(content, {
                    y: 0,
                    scale: 1,
                    opacity: 1,
                    filter: "blur(0px)",
                    clearProps: "transform,opacity,filter,willChange",
                });
                return;
            }

            gsap.set(card, {
                y: 360,
                scale: 0.72,
                borderRadius: "56px",
                opacity: 0.95,
                transformOrigin: "center bottom",
                willChange: "transform, opacity, border-radius",
                force3D: true,
            });

            gsap.set(content, {
                y: 80,
                scale: 0.94,
                opacity: 0,
                filter: "blur(18px)",
                willChange: "transform, opacity, filter",
                force3D: true,
            });

            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: section,
                    start: "top top",
                    end: "+=120%",
                    scrub: 1.4,
                    pin: true,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                    markers,
                },
            });

            timeline
                .to(card, {
                    y: 96,
                    scale: 1,
                    borderRadius: "32px",
                    opacity: 1,
                    ease: "power3.out",
                })
                .to(
                    content,
                    {
                        y: 0,
                        scale: 1,
                        opacity: 1,
                        filter: "blur(0px)",
                        ease: "power3.out",
                    },
                    "-=0.45",
                );
        },
        { scope: sectionRef, dependencies: [markers] },
    );

    return (
        <section ref={sectionRef} className="smooth-preview-section">
            <div className="smooth-preview-hero">
                <p>{eyebrow}</p>
                <h2>{headline}</h2>
                <div className="smooth-preview-actions">
                    <Link to={primaryHref}>{primaryCta}</Link>
                    <Link to={secondaryHref}>{secondaryCta}</Link>
                </div>
            </div>

            <div className="smooth-preview-card-wrap">
                <div ref={cardRef} className="smooth-preview-card">
                    <div ref={contentRef} className="smooth-preview-content">
                        <div className="smooth-preview-grid">
                            <div className="smooth-preview-panel smooth-preview-panel-large">
                                <div className="smooth-preview-panel-head" />
                                <div className="smooth-preview-lines">
                                    <span />
                                    <span />
                                    <span />
                                    <span />
                                </div>
                                <div className="smooth-preview-media">
                                    <img src="/assets/images/project-1.jpg" alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit' }} />
                                </div>
                            </div>

                            <div className="smooth-preview-panel smooth-preview-panel-small">
                                <button type="button">Play intro</button>
                                <div className="smooth-preview-panel-head" />
                                <div className="smooth-preview-lines">
                                    <span />
                                    <span />
                                    <span />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="smooth-preview-glow" />
                </div>
            </div>
        </section>
    );
};

export default SmoothScrollPreview;
