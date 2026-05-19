import { Link } from "react-router-dom";

const HeaderV2 = () => {
    return (
        <>
            <header className="header-menu-wrap">
                <div className="custom-container">
                    <div className="custom-row">

                        <Link to="/" className="logo">
                            <img src="/assets/images/logo.png" alt="Phong Dev Logo" />
                        </Link>

                        {/* Navigation menu */}
                        <nav className="navbar">
                            <ul className="menu">
                                <li>
                                    <Link to="/">Home <span /></Link>
                                </li>
                                <li>
                                    <Link to="/projects">Projects <span>(7)</span></Link>
                                </li>
                                <li>
                                    <Link to="/about">About Portfolio <span /></Link>
                                </li>
                                <li>
                                    <Link to="/contact">Contact <span /></Link>
                                </li>
                                <li className="dropdown-menu-item">
                                    <Link to="#">All Pages <i className="las la-angle-down" /></Link>
                                    <ul className="dropdown-list">
                                        <li><Link to="/">Home - Notch Menu</Link></li>
                                        <li><Link to="/home-2">Home Variant</Link></li>
                                        <li><Link to="/about">About Portfolio</Link></li>
                                        <li><Link to="/projects">Selected Work</Link></li>
                                        <li><Link to="/project-details/1">Project Detail</Link></li>
                                        <li><Link to="/blog">Blog</Link></li>
                                        <li><Link to="/blog-details/1">Blog Detail</Link></li>
                                        <li><Link to="/service-details/1">Capability Detail</Link></li>
                                        <li><Link to="/three-experiment">3D Experiment</Link></li>
                                        <li><Link to="/faq">FAQ</Link></li>
                                        <li><Link to="/contact">Project Brief</Link></li>
                                        <li><Link to="/not-found">404</Link></li>
                                    </ul>
                                </li>
                            </ul>
                        </nav>

                        {/* Header right info */}
                        <div className="header-right-info">
                            <a className="with-border" href="tel:+1234567890">(+84) 0123456789</a>
                            <a href="mailto:MindBlowingArt2692@gmail.com">
                                <i className="iconoir-mail-out" />
                            </a>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
};

export default HeaderV2;
