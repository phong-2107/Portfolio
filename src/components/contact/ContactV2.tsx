import btnArrow from "/assets/images/btn-arrow.svg";
import { useState } from "react";
import { toast } from "react-toastify";

const ContactV2 = () => {
    const handleForm = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        event.currentTarget.reset();
        toast.success("Thanks for the project brief");
    };

    const [budgetValue, setBudgetValue] = useState(60);

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setBudgetValue(Number(event.target.value));
    };

    return (
        <>
            <div className="contact-sec-2">
                <div className="custom-container">
                    <form id="contactForm" className="contact-form" onSubmit={handleForm}>
                        <input type="hidden" name="access_key" />
                        <input type="hidden" name="from_name" />
                        <input type="hidden" name="subject" />
                        <div className="col-2">
                            <div className="input-group">
                                <label htmlFor="first_name">First Name:</label>
                                <input type="text" name="first_name" id="first_name" placeholder="John" autoComplete="off" required />
                            </div>
                            <div className="input-group">
                                <label htmlFor="last_name">Last Name:</label>
                                <input type="text" name="last_name" id="last_name" placeholder="Carter" autoComplete="off" required />
                            </div>
                        </div>
                        <div className="input-group">
                            <label htmlFor="email">Email:</label>
                            <input type="email" id="email" name="email" placeholder="Johncarter@gmail.com" autoComplete="off" required />
                        </div>
                        <div className="input-group">
                            <label htmlFor="personal">What type of portfolio do you need?</label>
                            <div className="radio-btns">
                                <div className="radio-btn">
                                    <input type="radio" id="personal" name="portfolio_type" defaultValue="Personal Portfolio" defaultChecked />
                                    <label htmlFor="personal">Personal</label>
                                </div>
                                <div className="radio-btn">
                                    <input type="radio" id="studio" name="portfolio_type" defaultValue="Studio Portfolio" />
                                    <label htmlFor="studio">Studio</label>
                                </div>
                                <div className="radio-btn">
                                    <input type="radio" id="product" name="portfolio_type" defaultValue="Product Portfolio" />
                                    <label htmlFor="product">Product</label>
                                </div>
                                <div className="radio-btn">
                                    <input type="radio" id="business" name="portfolio_type" defaultValue="Creative Business" />
                                    <label htmlFor="business">Business</label>
                                </div>
                                <div className="radio-btn">
                                    <input type="radio" id="other" name="portfolio_type" defaultValue="Other" />
                                    <label htmlFor="other">Other</label>
                                </div>
                            </div>
                        </div>
                        <div className="input-group">
                            <label htmlFor="art_direction">What should the project include?</label>
                            <div className="checkbox-btns">
                                <div className="checkbox-btn">
                                    <input type="checkbox" name="service_type" id="art_direction" defaultValue="Art Direction" />
                                    <span className="checkbox-marker"><i className="las la-check" /></span>
                                    <span className="checkbox-label">Art Direction</span>
                                </div>
                                <div className="checkbox-btn">
                                    <input type="checkbox" name="service_type" id="web_design" defaultValue="Web Design" />
                                    <span className="checkbox-marker"><i className="las la-check" /></span>
                                    <span className="checkbox-label">Web Design</span>
                                </div>
                                <div className="checkbox-btn">
                                    <input type="checkbox" name="service_type" id="identity" defaultValue="Identity System" />
                                    <span className="checkbox-marker"><i className="las la-check" /></span>
                                    <span className="checkbox-label">Identity</span>
                                </div>
                                <div className="checkbox-btn">
                                    <input type="checkbox" name="service_type" id="development" defaultValue="Frontend Development" />
                                    <span className="checkbox-marker"><i className="las la-check" /></span>
                                    <span className="checkbox-label">Frontend</span>
                                </div>
                                <div className="checkbox-btn">
                                    <input type="checkbox" name="service_type" id="motion" defaultValue="Motion and 3D" />
                                    <span className="checkbox-marker"><i className="las la-check" /></span>
                                    <span className="checkbox-label">Motion / 3D</span>
                                </div>
                                <div className="checkbox-btn">
                                    <input type="checkbox" name="service_type" id="other-service" defaultValue="Other" />
                                    <span className="checkbox-marker"><i className="las la-check" /></span>
                                    <span className="checkbox-label">Other</span>
                                </div>
                            </div>
                        </div>
                        <div className="input-group">
                            <label htmlFor="pi_input">Budget:</label>
                            <div className="input-group-budget">
                                <input id="pi_input" type="range" name="budget" min={10} max={300} step={10} value={budgetValue} onChange={handleInputChange} />
                                <div className="budget-values d-flex align-items-center justify-content-between w-full">
                                    <div className="left-value">$10K</div>
                                    <div className="right-value">$<span id="budget-value">{budgetValue}</span>k</div>
                                </div>
                            </div>
                        </div>
                        <div className="input-group">
                            <label htmlFor="message">Project Brief:</label>
                            <textarea name="message" id="message" placeholder="Tell me about the work, audience, deadline, and assets you already have." required defaultValue={""} />
                        </div>
                        <div className="input-group">
                            <div className="single-checkbox checkbox-btn">
                                <input type="checkbox" name="terms_condition" id="condition" />
                                <span className="checkbox-marker"><i className="las la-check" /></span>
                                <span className="checkbox-label">I agree to be contacted about this portfolio project</span>
                            </div>
                        </div>
                        <div className="input-group">
                            <button type="submit" className="theme-btn">
                                Send Brief
                                <img src={btnArrow} alt="icon" />
                            </button>
                        </div>
                        <div id="result" />
                    </form>
                </div>
            </div>
        </>
    );
};

export default ContactV2;
