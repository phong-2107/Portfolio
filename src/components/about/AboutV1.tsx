import { useRef } from "react"
import unionIcon from "/assets/images/Union.svg"
import FactData from "../../jsonData/fact/FactData.json"
import SingleFactV1 from "./SingleFactV1"
import { Bulge } from "../utilities/Bulge"

const AboutV1 = () => {
    const rootRef = useRef<HTMLDivElement | null>(null);

    return (
        <div ref={rootRef} className="section about lightGradient" style={{ position: 'relative' }}>
            <Bulge type="Dark" />
            <div className="about-sec w-100" data-motion-el="about" data-local-motion="about-v1">
                <div className="custom-container" style={{ position: 'relative', zIndex: 1 }}>
                    <div className="section-header anime" data-motion-el="about-header">
                        <span className="section-subtitle" data-motion-el="about-subtitle">
                            <img src={unionIcon} alt="About" /> About
                        </span>
                        <h3 className="section-title reveal-type">
                            PHONG DEV is a portfolio for digital craft: thoughtful interfaces, cinematic motion, and production-ready frontend builds shaped for brands that need a memorable web presence.
                        </h3>
                    </div>
                    <div className="funfacts-wrap anime" data-motion-el="fact-list">
                        {FactData.map(fact =>
                            <SingleFactV1 fact={fact} key={fact.id} />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutV1;
