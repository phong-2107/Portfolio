import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedTextProps {
    children: React.ReactNode;
    className?: string;
}

const AnimatedText = ({ children, className = "" }: AnimatedTextProps) => {
    const textRef = useRef<HTMLHeadingElement | null>(null);

    useEffect(() => {
        const element = textRef.current;
        if (!element) return;

        const originalText = element.textContent || "";

        const splitTextManually = (element: HTMLElement) => {
            const text = element.textContent || "";
            element.innerHTML = "";
            const words = text.split(" ");

            words.forEach((word, i) => {
                const wordSpan = document.createElement("span");
                wordSpan.style.display = "inline-block";
                wordSpan.style.overflow = "hidden";
                wordSpan.className = "word";

                const chars = word.split("");
                chars.forEach((char) => {
                    const charSpan = document.createElement("span");
                    charSpan.textContent = char;
                    charSpan.style.display = "inline-block";
                    charSpan.className = "char";
                    wordSpan.appendChild(charSpan);
                });

                element.appendChild(wordSpan);

                if (i < words.length - 1) {
                    const space = document.createTextNode(" ");
                    element.appendChild(space);
                }
            });
        };

        splitTextManually(element);

        const chars = element.querySelectorAll(".char");
        const animation = gsap.from(chars, {
                scrollTrigger: {
                    trigger: element,
                    start: "top 80%",
                    end: "top -10%",
                    scrub: true,
                    markers: false,
                },
                opacity: 0.2,
                stagger: 0.05,
            });

        return () => {
            animation.scrollTrigger?.kill();
            animation.kill();
            element.textContent = originalText;
        };
    }, []);

    return <h3 ref={textRef} className={`section-title reveal-type ${className}`.trim()}>{children}</h3>;
};

export default AnimatedText;
