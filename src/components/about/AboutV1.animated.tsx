import { useRef } from "react";
import unionIcon from "/assets/images/Union.svg";
import AnimatedText from "../animated/AnimatedText";
import FactData from "../../jsonData/fact/FactData.json";
import SingleFactV1 from "./SingleFactV1";
import DotGrid from "./DotGrid";
import { useAboutV1Motion } from "./useAboutV1Motion";

const AboutV1Animated = () => {
    const rootRef = useRef<HTMLDivElement | null>(null);

    useAboutV1Motion(rootRef);

    return (
        <>
            <div ref={rootRef} className="about-sec" id="about" style={{ position: 'relative' }} data-motion-el="about" data-local-motion="about-v1">
                <DotGrid gap={16} baseColor="#253553" activeColor="#3670ff" dotSize={2.5} proximity={220} shockRadius={350} shockStrength={10} />
                <div className="custom-container" style={{ position: 'relative', zIndex: 1 }}>
                    <div className="section-header" data-motion-el="about-header">
                        <span className="section-subtitle" data-motion-el="about-subtitle">
                            <img src={unionIcon} alt="About" /> About
                        </span>
                        <AnimatedText>
                            PHONG DEV is a portfolio for digital craft: thoughtful interfaces, cinematic motion, and production-ready frontend builds shaped for brands that need a memorable web presence.
                        </AnimatedText>
                    </div>
                    <div className="funfacts-wrap" data-motion-el="fact-list">
                        {FactData.map(fact =>
                            <SingleFactV1 fact={fact} key={fact.id} />
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default AboutV1Animated;
