import { type ElementType, type ReactNode, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type ScrollRevealVariant = "standard" | "premium";

type ScrollRevealProps = {
    children: ReactNode;
    as?: ElementType;
    className?: string;
    targetClassName?: string;
    variant?: ScrollRevealVariant;
    playOnce?: boolean;
    scrub?: number | boolean;
    duration?: number;
    delay?: number;
    start?: string;
    end?: string;
    disabled?: boolean;
    markers?: boolean;
};

const revealVariants = {
    standard: {
        from: {
            y: 120,
            scale: 0.75,
            autoAlpha: 0,
        },
        to: {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            ease: "power4.out",
        },
    },
    premium: {
        from: {
            y: 160,
            scale: 0.65,
            autoAlpha: 0,
            filter: "blur(20px)",
        },
        to: {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            filter: "blur(0px)",
            ease: "expo.out",
        },
    },
} satisfies Record<ScrollRevealVariant, { from: gsap.TweenVars; to: gsap.TweenVars }>;

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

const ScrollReveal = ({
    children,
    as: Component = "div",
    className,
    targetClassName,
    variant = "standard",
    playOnce = false,
    scrub = 1.2,
    duration = 1.2,
    delay = 0,
    start,
    end = "top 45%",
    disabled = false,
    markers = false,
}: ScrollRevealProps) => {
    const scopeRef = useRef<HTMLElement | null>(null);
    const targetRef = useRef<HTMLDivElement | null>(null);

    useGSAP(
        () => {
            const target = targetRef.current;
            if (!target) return;

            const reduceMotion = window.matchMedia(reducedMotionQuery).matches;
            const hasBlur = variant === "premium";

            if (disabled || reduceMotion) {
                gsap.set(target, {
                    y: 0,
                    scale: 1,
                    autoAlpha: 1,
                    filter: hasBlur ? "blur(0px)" : undefined,
                    clearProps: "transform,opacity,visibility,filter,willChange",
                });
                return;
            }

            const selectedVariant = revealVariants[variant];
            const trigger = scopeRef.current ?? target;

            gsap.set(target, {
                ...selectedVariant.from,
                willChange: hasBlur ? "transform, opacity, filter" : "transform, opacity",
                transformOrigin: "50% 50%",
                force3D: true,
            });

            gsap.fromTo(target, selectedVariant.from, {
                ...selectedVariant.to,
                duration,
                delay,
                immediateRender: false,
                force3D: true,
                scrollTrigger: playOnce
                    ? {
                        trigger,
                        start: start ?? "top 80%",
                        toggleActions: "play none none reverse",
                        invalidateOnRefresh: true,
                        markers,
                    }
                    : {
                        trigger,
                        start: start ?? "top 85%",
                        end,
                        scrub,
                        invalidateOnRefresh: true,
                        markers,
                    },
            });
        },
        {
            scope: scopeRef,
            dependencies: [variant, playOnce, scrub, duration, delay, start, end, disabled, markers],
            revertOnUpdate: true,
        },
    );

    return (
        <Component ref={scopeRef} className={className}>
            <div ref={targetRef} className={targetClassName}>
                {children}
            </div>
        </Component>
    );
};

export default ScrollReveal;
export type { ScrollRevealProps, ScrollRevealVariant };
