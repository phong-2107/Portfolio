import sidebarbg from "/assets/images/sidebarbg.png";
import SocialShareV1 from "../social/SocialShareV1";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useNotchScrollLink from "../../hooks/useNotchScrollLink";

const HeaderV3 = () => {
    const [isSidebarActive, setIsSidebarActive] = useState(false);
    const [isHamburgActive, setIsHamburgActive] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsHamburgActive(window.scrollY >= 100);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const handleHamburgClick = () => {
        setIsSidebarActive(true);
        document.body.style.overflow = "hidden";
    };

    const handleCloseClick = () => {
        setIsSidebarActive(false);
        document.body.style.overflow = "auto";
    };

    useNotchScrollLink(".notch-bar-menu-wrap", "a[href^='#']");

    return (
        <>
            <div className="scroll-to-show-menu">
                <span className={`hamburg-menu ${isHamburgActive ? "active" : ""}`} onClick={handleHamburgClick}>
                    <span />
                    <span />
                    <span />
                </span>
            </div>

            <div className={`header-sidebar-wrap ${isSidebarActive ? "active" : ""}`}>
                <div className="header-sidebar-content">
                    <span className="close-header-sidebar" onClick={handleCloseClick}>
                        <i className="las la-times" />
                    </span>

                    <img src={sidebarbg} alt="sidebar" className="sidebar-shape" />
                    <div className="header-sidebar-top">
                        <ul>
                            <li>
                                <span>Based in Hanoi,</span>
                                <a href="mailto:MindBlowingArt2692@gmail.com">E: MindBlowingArt2692@gmail.com</a>
                            </li>
                            <li>
                                <span>Vietnam</span>
                                <a href="tel:+840123456789">(+84) 0123456789</a>
                            </li>
                        </ul>
                    </div>

                    <nav className="sidebar-menu">
                        <ul className="menu" id="sidebar-menu-id">
                            <li><a href="#about" onClick={handleCloseClick}>About</a></li>
                            <li><a href="#services" onClick={handleCloseClick}>Capabilities</a></li>
                            <li><a href="#projects" onClick={handleCloseClick}>Portfolio</a></li>
                            <li><a href="#awards" onClick={handleCloseClick}>Highlights</a></li>
                            <li><a href="#pricing" onClick={handleCloseClick}>Packages</a></li>
                            <li><a href="#contact" onClick={handleCloseClick}>Contact</a></li>
                        </ul>
                    </nav>
                    <div className="header-sidebar-bottom">
                        <ul>
                            <SocialShareV1 />
                        </ul>
                    </div>
                </div>
            </div>

            <div className="notch-bar-menu-wrap">
                <ul>
                    <li><a className="anchor active" href="#hero">Hero</a></li>
                    <li><a className="anchor" href="#about">About</a></li>
                    <li><a className="anchor" href="#services">Capabilities</a></li>
                    <li><a className="anchor" href="#projects">Portfolio</a></li>
                    <li><a className="anchor" href="#awards">Highlights</a></li>
                    <li><a className="anchor" href="#pricing">Packages</a></li>
                    <li><a className="anchor" href="#contact">Contact</a></li>
                </ul>
            </div>

            <header className="header-menu-wrap">
                <div className="custom-container">
                    <div className="custom-row">
                        <Link to="/" className="logo">
                            <img src="/assets/images/logo.png" alt="Phong Dev Portfolio" />
                        </Link>

                        <nav className="navbar">
                            <ul className="menu">
                                <li><a href="#hero">Home <span /></a></li>
                                <li><a href="#projects">Portfolio <span>(3)</span></a></li>
                                <li><a href="#services">Capabilities <span /></a></li>
                                <li><a href="#contact">Contact <span /></a></li>
                                <li className="dropdown-menu-item">
                                    <Link to="#">Pages <i className="las la-angle-down" /></Link>
                                    <ul className="dropdown-list">
                                        <li><Link to="/">Portfolio Home</Link></li>
                                        <li><Link to="/home-2">Notch Menu Home</Link></li>
                                        <li><Link to="/projects">Project Archive</Link></li>
                                        <li><Link to="/project-details/1">Project Detail</Link></li>
                                        <li><Link to="/service-details/1">Capability Detail</Link></li>
                                        <li><Link to="/three-experiment">3D Experiment</Link></li>
                                        <li><Link to="/contact">Contact</Link></li>
                                    </ul>
                                </li>
                            </ul>
                        </nav>

                        <div className="header-right-info">
                            <a className="with-border" href="tel:+840123456789">Available for projects</a>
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

export default HeaderV3;
