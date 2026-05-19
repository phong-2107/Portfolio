import Union from "/assets/images/Union.svg"
import { Bulge } from "../utilities/Bulge"

const AwardsV1 = () => {
    return (
        <div className="section awards darkGradient">
            <Bulge type="Light" />
            <div className="awards-sec w-100">
                <div className="section-header anime">
                    <span className="section-subtitle">
                        <img src={Union} alt="icon" />
                        HIGHLIGHTS
                    </span>
                </div>
                <div className="awards-list">

                    {/* Award 1 */}
                    <div className="awards-box active anime">
                        <div className="awards-inner">
                            <div className="overlay" />
                            <h4>I. Interactive Portfolio Systems</h4>
                            <span className="date">2024-2026</span>
                        </div>
                    </div>

                    {/* Award 2 */}
                    <div className="awards-box anime">
                        <div className="awards-inner">
                            <div className="overlay" />
                            <h4>II. Motion-Led Landing Pages</h4>
                            <span className="date">2025</span>
                        </div>
                    </div>

                    {/* Award 3 */}
                    <div className="awards-box anime">
                        <div className="awards-inner">
                            <div className="overlay" />
                            <h4>III. Responsive Frontend Builds</h4>
                            <span className="date">2024</span>
                        </div>
                    </div>

                    {/* Award 4 */}
                    <div className="awards-box anime">
                        <div className="awards-inner">
                            <div className="overlay" />
                            <h4>IV. Brand Visual Direction</h4>
                            <span className="date">2023-2025</span>
                        </div>
                    </div>

                    {/* Award 5 */}
                    <div className="awards-box anime">
                        <div className="awards-inner">
                            <div className="overlay" />
                            <h4>V. 3D and Video Background Art</h4>
                            <span className="date">2025</span>
                        </div>
                    </div>

                    {/* Award 6 */}
                    <div className="awards-box anime">
                        <div className="awards-inner">
                            <div className="overlay" />
                            <h4>VI. Creative System Prototypes</h4>
                            <span className="date">2026</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AwardsV1;
