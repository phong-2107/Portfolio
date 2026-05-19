import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface PreloaderProps {
    onComplete?: () => void;
}

const Preloader = ({ onComplete }: PreloaderProps) => {
    const wrapRef = useRef<HTMLDivElement>(null);
    const logoRef = useRef<HTMLImageElement>(null);
    const barFillRef = useRef<HTMLDivElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);
    const counterRef = useRef<HTMLSpanElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const wrap = wrapRef.current;
        const logo = logoRef.current;
        const barFill = barFillRef.current;
        const overlay = overlayRef.current;
        const counter = counterRef.current;
        const content = contentRef.current;
        if (!wrap || !logo || !barFill || !overlay || !counter || !content) return;

        gsap.set(content, { autoAlpha: 0, y: 24 });
        gsap.set(logo, { autoAlpha: 0, y: 28, filter: 'blur(16px)' });
        gsap.set(barFill, { scaleX: 0, transformOrigin: 'left center' });

        const tl = gsap.timeline({
            onComplete: () => {
                onComplete?.();
            }
        });

        tl.to(content, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' });

        tl.to(logo, {
            autoAlpha: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.95,
            ease: 'power3.out'
        }, '-=0.25');

        const obj = { val: 0 };
        tl.to(obj, {
            val: 100,
            duration: 1.1,
            ease: 'power2.inOut',
            onUpdate: () => {
                if (counter) counter.textContent = `${Math.round(obj.val)}%`;
            }
        }, '-=0.55');

        tl.to(barFill, {
            scaleX: 1,
            duration: 1.1,
            ease: 'power2.inOut'
        }, '<');

        tl.to({}, { duration: 0.25 });

        tl.to(wrap, {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.75,
            ease: 'expo.inOut',
        });

        tl.to(overlay, {
            autoAlpha: 0,
            duration: 0.35,
            ease: 'power2.in'
        }, '<');

        return () => { tl.kill(); };
    }, [onComplete]);

    return (
        <div ref={wrapRef} className="preloader-wrap">
            <div ref={overlayRef} className="preloader-glow" aria-hidden="true" />

            <div ref={contentRef} className="preloader-content">
                <img
                    ref={logoRef}
                    src="/assets/images/logo.png"
                    alt="Phong Dev Logo"
                    className="preloader-logo"
                />

                <div className="preloader-bar-wrap">
                    <div ref={barFillRef} className="preloader-bar-fill" />
                </div>

                <span ref={counterRef} className="preloader-counter">0%</span>
            </div>
        </div>
    );
};

export default Preloader;
