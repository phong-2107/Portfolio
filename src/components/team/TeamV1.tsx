import Union from "/assets/images/Union.svg"
import shape from "/assets/images/shape.svg"
import logo1 from "/assets/images/logo-1.png"
import btnArrow from "/assets/images/btn-arrow.svg"
import { Link } from "react-router-dom";
import TeamV1Data from "../../jsonData/team/TeamV1Data.json"
import SingleTeamV1 from "./SingleTeamV1"
import { Bulge } from "../utilities/Bulge"

const TeamV1 = () => {
    return (
        <div className="section team lightGradient">
            <Bulge type="Dark" />
            <div className="team-sec w-100">
                <div className="section-header anime">
                    <span className="section-subtitle">
                        <img src={Union} alt="icon" />
                        OUR MEMBERS
                    </span>
                </div>

                <div className="team-members anime">
                    {TeamV1Data.map(member =>
                        <SingleTeamV1 member={member} key={member.id} />
                    )}

                    {/* Join Us Section */}
                    <div className="team-cv-box">
                        <img src={shape} alt="shape" className="overlay" />
                        <div className="team-cv-header">
                            <img src={logo1} alt="logo" />
                            <h3 className="title">Work <br />With Me?</h3>
                            <p>Join the PHONG DEV community and unlock a world of creative possibilities.</p>
                        </div>
                        <div className="team-cv-footer">
                            <Link to="/contact" className="theme-btn">
                                Apply CV
                                <img src={btnArrow} alt="icon" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeamV1;
