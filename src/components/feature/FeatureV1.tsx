import Union from "/assets/images/Union.svg"
import { Link } from "react-router-dom";
import FeatureV1Data from "../../jsonData/feature/FeatureV1Data.json"
import SingleFeatureV1 from "./SingleFeatureV1";
import { Bulge } from "../utilities/Bulge"

const FeatureV1 = () => {
    return (
        <div className="section feature lightGradient">
            <Bulge type="Dark" />
            <div className="feature-sec w-100">
                <div className="custom-container">
                    <div className="section-header section-header2 anime">
                        <span className="section-subtitle">
                            <img src={Union} alt="icon" />
                            Portfolio
                        </span>
                        <h2 className="section-title section-title2">
                            Selected <span>Works</span>
                        </h2>
                        <p className="section-desc text-color-change">
                            A curated set of visual systems, landing pages, and interactive interfaces built with a focus on rhythm, clarity, and memorable first impressions. <br />
                            Each piece balances sharp art direction with practical frontend performance.
                        </p>
                    </div>
                    <div className="feature-project-lists anime">
                        {FeatureV1Data.map(feature =>
                            <SingleFeatureV1 feature={feature} key={feature.id} />
                        )}
                    </div>
                    <div className="feature-more-btn-wrap anime">
                        <Link to="/projects" className="theme-btn">
                            View More
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FeatureV1;
