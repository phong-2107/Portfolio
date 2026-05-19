import btnArrow from '/assets/images/btn-arrow.svg';
import contactThumb from '/assets/images/contact.png';
import { toast } from 'react-toastify';
import { Bulge } from "../utilities/Bulge"

const ContactV1 = () => {

    const handleForm = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        event.currentTarget.reset();
        toast.success("Thanks for reaching out");
    }

    return (
        <div className="section contact darkGradient">
            <Bulge type="Light" />
            <div className="contact-sec w-100">
                <div className="custom-row">
                    <div className="left anime">
                        <div className="contact-content">
                            <h3>Let&apos;s <span>Build</span></h3>
                            <p>
                                <span className="required">*</span> Share the portfolio, launch page, or visual system you want to create. I will review the scope and reply with the clearest next step.
                            </p>
                            <form id="contact-form" className="contact-form" onSubmit={handleForm}>
                                <div className="input-group">
                                    <input type="text" name="name" placeholder="Name" autoComplete="off" required />
                                </div>
                                <div className="col-2">
                                    <div className="input-group">
                                        <input type="email" name="email" placeholder="E-mail" autoComplete="off" required />
                                    </div>
                                    <div className="input-group">
                                        <input type="text" name="phone" autoComplete="off" placeholder="Phone" required />
                                    </div>
                                </div>
                                <div className="input-group">
                                    <textarea name="message" id="message" placeholder="Project brief" autoComplete="off" required />
                                </div>
                                <div className="input-group">
                                    <button type="submit" className="theme-btn">
                                        Send Project Brief
                                        <img src={btnArrow} alt="icon" />
                                    </button>
                                </div>
                            </form>
                            <div id="result" />
                        </div>
                    </div>
                    <div className="right anime">
                        <div className="img-box">
                            <img src={contactThumb} alt="contact" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactV1;
