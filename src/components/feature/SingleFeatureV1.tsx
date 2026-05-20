import { Link } from "react-router-dom";

interface DataType {
    id?: number;
    thumb?: string;
    projectName?: string;
    subTitle1?: string;
    subTitle2?: string;
    info?: string;
    date?: string;
}

const SingleFeatureV1 = ({ feature }: { feature: DataType }) => {
    const { id, thumb, projectName, subTitle1, subTitle2, info, date } = feature;

    return (
        <div className="feature-project">
            <Link to={`/project-details/${id}`} className="project-link-overlay" aria-label={`View ${projectName}`} />
            
            <div className="img-box">
                <img src={`/assets/images/${thumb}`} alt={projectName} />
            </div>
            
            <div className="v1-project-infos">
                <div className="project-main-info">
                    <h3 className="project-title">{projectName}</h3>
                    <p className="project-desc">{subTitle1} {subTitle2}</p>
                </div>
                
                <div className="project-meta-wrap">
                    <div className="project-meta-tags">
                        <span className="meta-tag">{info}</span>
                        <span className="meta-tag">{date}</span>
                    </div>
                    <div className="project-cta">
                        <span>View Case Study</span>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17l9.2-9.2M17 16.8V7H7.2"/></svg>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SingleFeatureV1;
