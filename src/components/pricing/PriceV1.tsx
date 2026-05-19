import { Link } from "react-router-dom";
import Union from "/assets/images/Union.svg"
import pricingNavbar from "/assets/images/pricing-navbar.svg"
import pricingShape1 from "/assets/images/pricing-shape1.png"
import pricingShape2 from "/assets/images/pricing-shape2.png"
import btnArrow from "/assets/images/btn-arrow.svg"
import featuredIcon from "/assets/images/featured-icon.svg"
import { useRef } from "react";
import useTabIndicator from "../../hooks/useTabIndicator";
import { Bulge } from "../utilities/Bulge"

const PriceV1 = () => {

    const indicatorRef = useRef<HTMLSpanElement>(null);
    const navRef = useRef<HTMLUListElement>(null);
    useTabIndicator({ navRef, indicatorRef });

    return (
        <div className="section price darkGradient">
            <Bulge type="Light" />
            <div className="pricing-sec w-100">
                <div className="custom-container">
                    <div className="section-header section-header2 anime">
                        <span className="section-subtitle">
                            <img src={Union} alt="icon" />
                            PROJECT PACKAGES
                        </span>
                        <h2 className="section-title section-title2">
                            Clear Scope, <span>Strong Delivery</span>
                        </h2>
                        <p className="section-desc">
                            Choose a starting point for a focused portfolio, product page, or interactive web presence. <br />
                            Each package can be shaped around your content, timeline, and launch goals.
                        </p>
                    </div>
                    <div className="pricing_nav_wrap anime">
                        <ul className="pricing_nav nav-tabs" id="myTab" role="tablist" ref={navRef}>
                            <li className="nav-item" role="presentation">
                                <button className="nav-link active" id="monthly-tab" data-bs-toggle="tab" data-bs-target="#monthly" type="button" role="tab" aria-controls="monthly" aria-selected="true">Project</button>
                            </li>
                            <li className="nav-item" role="presentation">
                                <button className="nav-link" id="annual-tab" data-bs-toggle="tab" data-bs-target="#annual" type="button" role="tab" aria-controls="annual" aria-selected="false">Retainer <span>-20%</span></button>
                            </li>
                        </ul>
                        <span className="nav-hover-shape" ref={indicatorRef} style={{ left: 439, opacity: 1 }}>
                            <img src={pricingNavbar} alt="shape" />
                        </span>
                    </div>
                    <div className="tab-content anime" id="myTabContent">
                        <div className="tab-pane fade show active" id="monthly" role="tabpanel" aria-labelledby="monthly-tab">
                            <div className="pricing-lists">
                                <div className="shape_img shape_img1">
                                    <img src={pricingShape1} alt="shape" />
                                </div>
                                <div className="shape_img shape_img2">
                                    <img src={pricingShape2} alt="shape" />
                                </div>
                                <div className="pricing-box">
                                    <div className="pricing-header">
                                        <span className="title">Portfolio Starter</span>
                                        <h3 className="price">$1.200<span>/project</span></h3>
                                        <p className="content">
                                            <span className="required">*</span> Ideal for a polished personal portfolio or focused one-page showcase.
                                        </p>
                                        <ul className="feature-lists">
                                            <li><span className="icon"><i className="las la-check" /></span> One-page portfolio structure</li>
                                            <li><span className="icon"><i className="las la-check" /></span> Responsive visual direction</li>
                                            <li><span className="icon"><i className="las la-check" /></span> Basic motion and hover states</li>
                                            <li><span className="icon"><i className="las la-check" /></span> Contact section setup</li>
                                            <li><span className="icon"><i className="las la-check" /></span> Launch-ready frontend files</li>
                                        </ul>
                                    </div>
                                    <div className="pricing-footer">
                                        <Link to="#" className="theme-btn">
                                            Start This Package <img src={btnArrow} alt="icon" />
                                        </Link>
                                    </div>
                                </div>
                                <div className="pricing-box">
                                    <span className="pricing-featured-icon">
                                        <img src={featuredIcon} alt="icon" />
                                    </span>
                                    <div className="pricing-header">
                                        <span className="title">Signature Experience</span>
                                        <h3 className="price">$2.800<span>/project</span></h3>
                                        <p className="content">
                                            <span className="required">*</span> Best for a premium portfolio or launch page with stronger motion.
                                        </p>
                                        <ul className="feature-lists">
                                            <li><span className="icon"><i className="las la-check" /></span> Multi-section portfolio system</li>
                                            <li><span className="icon"><i className="las la-check" /></span> Scroll-triggered animation design</li>
                                            <li><span className="icon"><i className="las la-check" /></span> Video or 3D visual integration</li>
                                            <li><span className="icon"><i className="las la-check" /></span> Project case-study templates</li>
                                            <li><span className="icon"><i className="las la-check" /></span> Performance and responsive polish</li>
                                        </ul>
                                    </div>
                                    <div className="pricing-footer">
                                        <Link to="/contact" className="theme-btn">
                                            Build the Signature <img src={btnArrow} alt="icon" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="tab-pane fade" id="annual" role="tabpanel" aria-labelledby="annual-tab">
                            <div className="pricing-lists">
                                <div className="shape_img shape_img1">
                                    <img src={pricingShape1} alt="shape" />
                                </div>
                                <div className="shape_img shape_img2">
                                    <img src={pricingShape2} alt="shape" />
                                </div>
                                <div className="pricing-box">
                                    <div className="pricing-header">
                                        <span className="title">Creative Retainer</span>
                                        <h3 className="price">$900<span>/month</span></h3>
                                        <p className="content">
                                            <span className="required">*</span> For ongoing visual updates, page improvements, and campaign assets.
                                        </p>
                                        <ul className="feature-lists">
                                            <li><span className="icon"><i className="las la-check" /></span> Monthly design iterations</li>
                                            <li><span className="icon"><i className="las la-check" /></span> Landing page refinements</li>
                                            <li><span className="icon"><i className="las la-check" /></span> Motion and interaction updates</li>
                                            <li><span className="icon"><i className="las la-check" /></span> Asset preparation</li>
                                            <li><span className="icon"><i className="las la-check" /></span> Priority async support</li>
                                        </ul>
                                    </div>
                                    <div className="pricing-footer">
                                        <Link to="/contact" className="theme-btn">
                                            Reserve Retainer <img src={btnArrow} alt="icon" />
                                        </Link>
                                    </div>
                                </div>
                                <div className="pricing-box">
                                    <span className="pricing-featured-icon">
                                        <img src={featuredIcon} alt="icon" />
                                    </span>
                                    <div className="pricing-header">
                                        <span className="title">Product Design Partner</span>
                                        <h3 className="price">$2.200<span>/month</span></h3>
                                        <p className="content">
                                            <span className="required">*</span> For founders and teams that need ongoing design plus frontend execution.
                                        </p>
                                        <ul className="feature-lists">
                                            <li><span className="icon"><i className="las la-check" /></span> Product and website design support</li>
                                            <li><span className="icon"><i className="las la-check" /></span> Frontend component implementation</li>
                                            <li><span className="icon"><i className="las la-check" /></span> Prototype and interaction direction</li>
                                            <li><span className="icon"><i className="las la-check" /></span> Launch page and content updates</li>
                                            <li><span className="icon"><i className="las la-check" /></span> Priority delivery queue</li>
                                        </ul>
                                    </div>
                                    <div className="pricing-footer">
                                        <Link to="/contact" className="theme-btn">
                                            Plan the Partnership <img src={btnArrow} alt="icon" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PriceV1;
