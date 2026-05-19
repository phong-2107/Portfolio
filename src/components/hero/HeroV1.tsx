import { useEffect, useRef } from "react";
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

        const handlePointerMove = (event: PointerEvent) => {
            const rect = root.getBoundingClientRect();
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

            if (frameId) window.cancelAnimationFrame(frameId);
        };
    }, []);

    return (
        <div ref={rootRef} className="section hero darkGradient">
            <Bulge type="Light" />
            <div className="hero-sec w-100" data-motion-el="hero">
                <div className="custom-container">
                    <div className="hero-inner" data-motion-el="hero-inner">

                        {/* Video Section */}
                        <div className="hero-video anime" data-motion-el="hero-video">
                            {/* @ts-ignore */}
                            <spline-viewer url="https://prod.spline.design/4QDf3qwGtpRrRVFU/scene.splinecode"></spline-viewer>
                        </div>

                        <div className="hero-top anime" data-motion-el="hero-top">

                            {/* Hero Description */}
                            <div className="hero-top-desc" data-motion-el="hero-top-desc">
                                <p data-motion-el="hero-copy-primary">{`"I design and build immersive digital experiences where motion, interface, and storytelling work as one system."`}</p>
                                <p data-motion-el="hero-copy-secondary">Selected work across portfolio websites, interactive landing pages, visual systems, and high-impact product moments for modern brands.</p>
                            </div>

                            {/* Author Information */}
                            <div className="author-info" data-motion-el="author-info">
                                <h4>PHONG DEV Portfolio</h4>
                                <span>Creative Developer / Digital Designer</span>
                            </div>
                        </div>

                        {/* Hero Bottom Section */}
                        <div className="hero-bottom anime" data-motion-el="hero-bottom">
                            <div className="left" data-motion-el="hero-title">
                                <h2 data-motion-el="hero-title-line-1">Digital Craft</h2>
                                <h2 data-motion-el="hero-title-line-2">In Motion</h2>
                            </div>

                            {/* Button Section */}
                            <Link to="/contact" className="theme-btn" data-motion-el="hero-cta">
                                Download my Portfolio
                                <img src={btnArrowIcon} alt="icon" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroV1;
