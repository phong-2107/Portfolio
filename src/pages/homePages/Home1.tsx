import AboutV1 from "../../components/about/AboutV1";
import AwardsV1 from "../../components/awards/AwardsV1";
import ContactV1 from "../../components/contact/ContactV1";
import FeatureV1 from "../../components/feature/FeatureV1";
import HeroV1 from "../../components/hero/HeroV1";
import PartnerV1 from "../../components/partner/PartnerV1";
import PriceV1 from "../../components/pricing/PriceV1";
import ServicesV1 from "../../components/services/ServicesV1";
import TeamV1 from "../../components/team/TeamV1";
import TestimonialV1 from "../../components/testimonial/TestimonialV1";
import { FullpageMotionProvider } from "../../components/utilities/FullpageMotionProvider";
import HeaderV1 from "../../components/header/HeaderV1";
import FooterV1 from "../../components/footer/FooterV1";

const Home1Page = () => {
    return (
        <div className="phongdev-main">
            <HeaderV1 />
            <FullpageMotionProvider>
                <HeroV1 />
                <AboutV1 />
                <ServicesV1 />
                <FeatureV1 />
                <AwardsV1 />
                <TeamV1 />
                <PriceV1 />
                <TestimonialV1 />
                <ContactV1 />
                <PartnerV1 />
                <div className="section footer fp-auto-height footer-section">
                    <FooterV1 />
                </div>
            </FullpageMotionProvider>
        </div>
    );
};

export default Home1Page;
