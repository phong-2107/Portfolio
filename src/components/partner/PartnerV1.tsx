import PartnerData from "../../jsonData/partner/PartnerData.json";
import { Bulge } from "../utilities/Bulge"

const PartnerV1 = () => {
    return (
        <div className="section partner lightGradient">
            <Bulge type="Dark" />
            <div className="our-partner-sec w-100 anime">
                <ul>
                    {PartnerData.map(data =>
                        <li key={data.id}><img src={`/assets/images/${data.thumb}`} alt="client" /></li>
                    )}
                </ul>
            </div>
        </div>
    );
};

export default PartnerV1;
