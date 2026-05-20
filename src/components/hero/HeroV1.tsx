import { useEffect, useRef, useState } from "react";
import btnArrowIcon from "/assets/images/btn-arrow.svg";
import { Link } from "react-router-dom";
import { Bulge } from "../utilities/Bulge";

const HeroV1 = () => {
    const rootRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const root = rootRef.current;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const finePointer = window.matchMedia("(pointer: fine)").matches;

        if (!root || reduceMotion || !finePointer) return;

        let frameId = 0;
        let currentX = 0;
        let currentY = 0;
        let targetX = 0;
        let targetY = 0;
        let isInsideHero = false;

        const setPosition = (x: number, y: number) => {
            root.style.setProperty("--hero-pointer-x", `${x}px`);
            root.style.setProperty("--hero-pointer-y", `${y}px`);
            root.style.setProperty("--hero-parallax-x", `${(x / Math.max(root.clientWidth, 1) - 0.5) * 28}px`);
            root.style.setProperty("--hero-parallax-y", `${(y / Math.max(root.clientHeight, 1) - 0.5) * 28}px`);
        };

        const animate = () => {
            currentX += (targetX - currentX) * 0.22;
            currentY += (targetY - currentY) * 0.22;
            setPosition(currentX, currentY);

            if (
                isInsideHero ||
                Math.abs(targetX - currentX) > 0.5 ||
                Math.abs(targetY - currentY) > 0.5
            ) {
                frameId = window.requestAnimationFrame(animate);
            } else {
                frameId = 0;
            }
        };

        let cachedRect: DOMRect | null = null;
        let rectDirty = true;

        const getRect = () => {
            if (rectDirty || !cachedRect) {
                cachedRect = root.getBoundingClientRect();
                rectDirty = false;
            }
            return cachedRect;
        };

        const markRectDirty = () => { rectDirty = true; };
        window.addEventListener("scroll", markRectDirty, { passive: true });
        window.addEventListener("resize", markRectDirty, { passive: true });

        const handlePointerMove = (event: PointerEvent) => {
            const rect = getRect();
            isInsideHero = true;
            targetX = event.clientX - rect.left;
            targetY = event.clientY - rect.top;

            if (!frameId) {
                currentX = targetX;
                currentY = targetY;
                setPosition(currentX, currentY);
                frameId = window.requestAnimationFrame(animate);
            }
        };

        const handlePointerLeave = () => {
            isInsideHero = false;
            targetX = root.clientWidth * 0.62;
            targetY = root.clientHeight * 0.24;
        };

        targetX = root.clientWidth * 0.62;
        targetY = root.clientHeight * 0.24;
        currentX = targetX;
        currentY = targetY;
        setPosition(currentX, currentY);

        root.addEventListener("pointermove", handlePointerMove, { passive: true });
        root.addEventListener("pointerleave", handlePointerLeave);

        return () => {
            root.removeEventListener("pointermove", handlePointerMove);
            root.removeEventListener("pointerleave", handlePointerLeave);
            window.removeEventListener("scroll", markRectDirty);
            window.removeEventListener("resize", markRectDirty);

            if (frameId) window.cancelAnimationFrame(frameId);
        };
    }, []);

    const [isIntersecting, setIsIntersecting] = useState(true);

    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsIntersecting(entry.isIntersecting);
            },
            { threshold: 0.01 } // Trigger when at least 1% visible
        );

        observer.observe(root);

        return () => {
            observer.disconnect();
        };
    }, []);

    return (
        <div ref={rootRef} className="section hero darkGradient">
            <Bulge type="Light" />
            <div className="hero-sec w-100" data-motion-el="hero">
                <div className="custom-container">
                    <div className="hero-inner hero-v1-layout" data-motion-el="hero-inner">

                        {/* Video Section */}
                        <div className="hero-video anime" data-motion-el="hero-video">
                            {/* @ts-ignore */}
                            <spline-viewer 
                                style={{ display: isIntersecting ? 'block' : 'none' }}
                                url="https://prod.spline.design/4QDf3qwGtpRrRVFU/scene.splinecode"
                            ></spline-viewer>
                        </div>

                        {/* Massive Cinematic Title */}
                        <div className="hero-title-wrapper anime" data-motion-el="hero-title">
                            <h1 className="hero-title-main">
                                <span className="line-1" data-motion-el="hero-title-line-1">Digital Craft</span>
                                <span className="line-2" data-motion-el="hero-title-line-2">In Motion</span>
                            </h1>
                        </div>

                        {/* Framing Elements */}
                        <div className="hero-meta-wrapper anime">
                            <div className="hero-meta-left">
                                <div className="author-info" data-motion-el="author-info">
                                    <h4>PHONG DEV</h4>
                                    <span>Creative Developer / Designer</span>
                                </div>
                                <Link to="/contact" className="theme-btn" data-motion-el="hero-cta">
                                    Download my Portfolio
                                    <img src={btnArrowIcon} alt="icon" />
                                </Link>
                            </div>

                            <div className="hero-meta-right">
                                <div className="hero-desc" data-motion-el="hero-top-desc">
                                    <p data-motion-el="hero-copy-primary">{`"I design and build immersive digital experiences where motion, interface, and storytelling work as one system."`}</p>
                                    <p data-motion-el="hero-copy-secondary">Selected work across portfolio websites, interactive landing pages, visual systems, and high-impact product moments for modern brands.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroV1;
