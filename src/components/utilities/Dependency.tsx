import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ScrollToTop } from "react-simple-scroll-up";
import AOS from "aos";
import GsapEffects from "../animated/GsapEffects";
import SmoothScroll from "./SmoothScroll";
import { usePointerInteractions } from "../../hooks/usePointerInteractions";
import MotionCursor from "../animated/MotionCursor";

const Dependency = () => {
    const { pathname } = useLocation();
    const isHome1 = pathname === "/";

    usePointerInteractions();

    useEffect(() => {
        if (isHome1) return;

        AOS.init({
            easing: "ease-out-back",
            duration: 1000,
            once: true,
            disable: () => window.innerWidth < 768
        });

        return () => AOS.refresh();
    }, [isHome1]);

    return (
        <>
            {!isHome1 && <SmoothScroll />}
            {!isHome1 && <GsapEffects />}
            <MotionCursor />
            <ScrollToTop symbol={<i className="fas fa-long-arrow-up" aria-hidden="true"></i>} aria-hidden="true" />
        </>
    );
};

export default Dependency;
