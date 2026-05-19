import ContactV1 from "../../components/contact/ContactV1";
import FeatureV1 from "../../components/feature/FeatureV1";
import LayoutV3 from "../../components/layouts/LayoutV3";
import PartnerV1 from "../../components/partner/PartnerV1";
import TorusHero from "../../components/hero/TorusHero";

const ThreeExperimentPage = () => {
    return (
        <>
            <div className="aixor-main three-experiment-page">
                <LayoutV3>
                    <TorusHero />
                    <FeatureV1 />
                    <ContactV1 />
                    <PartnerV1 />
                </LayoutV3>
            </div>
        </>
    );
};

export default ThreeExperimentPage;
