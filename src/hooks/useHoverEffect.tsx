import { useEffect, useRef } from 'react';

interface UseHoverEffectReturn {
    containerRef: React.RefObject<HTMLDivElement>;
    hoverElementRef: React.RefObject<HTMLDivElement>;
}

const useHoverEffect = (): UseHoverEffectReturn => {
    const containerRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;
    const hoverElementRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;

    useEffect(() => {
        const container = containerRef.current;
        const hoverElement = hoverElementRef.current;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const finePointer = window.matchMedia("(pointer: fine)").matches;

        if (container && hoverElement && !reduceMotion && finePointer) {
            const size = 120;
            let currentX = container.offsetWidth / 2 - size / 2;
            let currentY = container.offsetHeight / 2 - size / 2;
            let targetX = currentX;
            let targetY = currentY;
            let frameId = 0;
            let isActive = false;

            hoverElement.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

            const animate = () => {
                currentX += (targetX - currentX) * 0.18;
                currentY += (targetY - currentY) * 0.18;

                hoverElement.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

                if (isActive || Math.abs(targetX - currentX) > 0.5 || Math.abs(targetY - currentY) > 0.5) {
                    frameId = requestAnimationFrame(animate);
                } else {
                    frameId = 0;
                }
            };

            const handlePointerMove = (event: PointerEvent) => {
                const boxRect = container.getBoundingClientRect();
                targetX = event.clientX - boxRect.left - size / 2;
                targetY = event.clientY - boxRect.top - size / 2;

                isActive = true;
                hoverElement.classList.add('active');
                if (!frameId) frameId = requestAnimationFrame(animate);
            };

            const handlePointerLeave = () => {
                isActive = false;
                hoverElement.classList.remove('active');
                targetX = container.offsetWidth / 2 - size / 2;
                targetY = container.offsetHeight / 2 - size / 2;
                if (!frameId) frameId = requestAnimationFrame(animate);
            };

            container.addEventListener('pointermove', handlePointerMove, { passive: true });
            container.addEventListener('pointerleave', handlePointerLeave);

            return () => {
                container.removeEventListener('pointermove', handlePointerMove);
                container.removeEventListener('pointerleave', handlePointerLeave);
                if (frameId) cancelAnimationFrame(frameId);
            };
        }
    }, []);

    return { containerRef, hoverElementRef };
};

export default useHoverEffect;
