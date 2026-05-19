import AboutV1 from "../../components/about/AboutV1";
import ScrollReveal from "../../components/animated/ScrollReveal";
import AwardsV1 from "../../components/awards/AwardsV1";
import ContactV1 from "../../components/contact/ContactV1";
import FeatureV1 from "../../components/feature/FeatureV1";
import HeroV1 from "../../components/hero/HeroV1";
import LayoutV1 from "../../components/layouts/LayoutV1";
import PartnerV1 from "../../components/partner/PartnerV1";
import PriceV1 from "../../components/pricing/PriceV1";
import ServicesV1 from "../../components/services/ServicesV1";
import TeamV1 from "../../components/team/TeamV1";
import TestimonialV1 from "../../components/testimonial/TestimonialV1";

const Home1Animated = () => {
    return (
        <div className="phongdev-main" data-motion-el="home1-root">
            <LayoutV1>
                <HeroV1 />
                <ScrollReveal variant="premium" targetClassName="scroll-animate">
                    <AboutV1 />
                </ScrollReveal>
                <ScrollReveal variant="standard" targetClassName="scroll-animate">
                    <ServicesV1 />
                </ScrollReveal>
                <ScrollReveal variant="premium" targetClassName="scroll-animate">
                    <FeatureV1 />
                </ScrollReveal>
                <ScrollReveal variant="standard" targetClassName="scroll-animate">
                    <AwardsV1 />
                </ScrollReveal>
                <ScrollReveal variant="standard" targetClassName="scroll-animate">
                    <TeamV1 />
                </ScrollReveal>
                <ScrollReveal variant="premium" targetClassName="scroll-animate">
                    <PriceV1 />
                </ScrollReveal>
                <ScrollReveal variant="standard" targetClassName="scroll-animate">
                    <TestimonialV1 />
                </ScrollReveal>
                <ScrollReveal variant="premium" targetClassName="scroll-animate">
                    <ContactV1 />
                </ScrollReveal>
                <ScrollReveal variant="standard" targetClassName="scroll-animate">
                    <PartnerV1 />
                </ScrollReveal>
            </LayoutV1>
        </div>
    );
};

export default Home1Animated;
