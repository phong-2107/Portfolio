import { useEffect, useRef } from "react";

type Point = {
    x: number;
    y: number;
    life: number;
};

type Ripple = {
    x: number;
    y: number;
    radius: number;
    alpha: number;
};

const CursorTrail = () => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const finePointer = window.matchMedia("(pointer: fine)").matches;

        if (!canvas || reduceMotion || !finePointer) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;
        let frameId = 0;
        const points: Point[] = [];
        let ripples: Ripple[] = [];

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const handlePointerMove = (event: PointerEvent) => {
            points.push({ x: event.clientX, y: event.clientY, life: 1 });
            if (points.length > 16) points.shift();
        };

        const handlePointerDown = (event: PointerEvent) => {
            ripples.push({
                x: event.clientX,
                y: event.clientY,
                radius: 0,
                alpha: 0.85,
            });
        };

        const draw = () => {
            ctx.clearRect(0, 0, width, height);

            points.forEach((point) => {
                point.life *= 0.9;
            });

            while (points.length && points[0].life < 0.05) {
                points.shift();
            }

            if (points.length > 1) {
                ctx.beginPath();
                ctx.moveTo(points[0].x, points[0].y);

                for (let i = 1; i < points.length - 1; i += 1) {
                    const current = points[i];
                    const next = points[i + 1];
                    const midX = (current.x + next.x) / 2;
                    const midY = (current.y + next.y) / 2;
                    ctx.quadraticCurveTo(current.x, current.y, midX, midY);
                }

                const first = points[0];
                const last = points[points.length - 1];
                const gradient = ctx.createLinearGradient(first.x, first.y, last.x, last.y);
                gradient.addColorStop(0, "rgba(74, 118, 255, 0)");
                gradient.addColorStop(0.45, "rgba(124, 167, 255, 0.45)");
                gradient.addColorStop(1, "rgba(255, 255, 255, 0.92)");

                ctx.strokeStyle = gradient;
                ctx.lineWidth = 2.4;
                ctx.lineCap = "round";
                ctx.lineJoin = "round";
                ctx.shadowBlur = 18;
                ctx.shadowColor = "rgba(89, 138, 255, 0.38)";
                ctx.stroke();
                ctx.shadowBlur = 0;
            }

            ripples.forEach((ripple) => {
                ctx.beginPath();
                ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(200, 220, 255, ${ripple.alpha})`;
                ctx.lineWidth = 1.7;
                ctx.stroke();

                ctx.beginPath();
                ctx.arc(ripple.x, ripple.y, ripple.radius * 0.45, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(255, 255, 255, ${ripple.alpha * 0.38})`;
                ctx.lineWidth = 1;
                ctx.stroke();

                ripple.radius += 1.9;
                ripple.alpha -= 0.025;
            });

            ripples = ripples.filter((ripple) => ripple.alpha > 0);
            frameId = window.requestAnimationFrame(draw);
        };

        resize();
        window.addEventListener("resize", resize);
        window.addEventListener("pointermove", handlePointerMove);
        window.addEventListener("pointerdown", handlePointerDown);
        frameId = window.requestAnimationFrame(draw);

        return () => {
            window.cancelAnimationFrame(frameId);
            window.removeEventListener("resize", resize);
            window.removeEventListener("pointermove", handlePointerMove);
            window.removeEventListener("pointerdown", handlePointerDown);
        };
    }, []);

    return <canvas className="cursor-trail" ref={canvasRef} aria-hidden="true" />;
};

export default CursorTrail;
