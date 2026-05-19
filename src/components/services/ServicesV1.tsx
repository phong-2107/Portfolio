import Union from "/assets/images/Union.svg"
import arrowDown from "/assets/images/arrow-down.svg"
import ServicesV1Data from "../../jsonData/services/ServicesV1Data.json"
import SingleServicesV1 from "./SingleServicesV1"
import { Bulge } from "../utilities/Bulge"

const ServicesV1 = () => {
    return (
        <div className="section services darkGradient">
            <Bulge type="Light" />
            <div className="service-sec w-100">
                <div className="custom-container anime">
                    <div className="section-header">
                        <span className="section-subtitle">
                            <img src={Union} alt="icon" />
                            Capabilities
                        </span>
                        <h3 className="section-title reveal-type">
                            {`From visual direction to frontend execution, each project is treated as a complete digital experience: clear, responsive, expressive, and built to launch.`}
                        </h3>
                    </div>
                </div>
                <div className="service-lists-wrap anime">
                    <div className="service-lists-header">
                        <div className="custom-container">
                            <div className="service-header-th">
                                <img src={arrowDown} alt="icon" />
                                Focus
                            </div>
                            <div className="service-header-th">
                                <img src={arrowDown} alt="icon" />
                                Deliverables
                            </div>
                            <div className="service-header-th">
                                <img src={arrowDown} alt="icon" />
                                Visual Asset
                            </div>
                        </div>
                    </div>

                    {/* Service Lists */}
                    <div className="service-lists">
                        {ServicesV1Data.map(services =>
                            <SingleServicesV1 services={services} key={services.id} />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServicesV1;
