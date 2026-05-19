import TestimonialData from '../../jsonData/testimonial/TestimonialData.json'
import SingleTestimonialV1 from './SingleTestimonialV1';
import Union from "/assets/images/Union.svg"
import { Bulge } from "../utilities/Bulge"

const TestimonialV1 = () => {
    return (
        <div className="section testimonial lightGradient">
            <Bulge type="Dark" />
            <div className="testimonial-sec w-100">
                <div className="section-header anime">
                    <span className="section-subtitle">
                        <img src={Union} alt="icon" />
                        OUR REVIEWS
                    </span>
                </div>
                <div className="testimonial-lists-wrap anime">
                    <div className="hover_mouse">
                        <span>Showing Down...</span>
                    </div>
                    <div className="testimonial-lists">
                        {TestimonialData.map(testimonial =>
                            <SingleTestimonialV1 testimonial={testimonial} key={testimonial.id} />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TestimonialV1;
