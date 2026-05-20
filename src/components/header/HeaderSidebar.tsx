import sidebarbg from "/assets/images/sidebarbg.png";
import SocialShareV1 from "../social/SocialShareV1";
import { moveToSection } from "../utilities/scrollNavigation";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const HeaderSidebar = () => {
    const [isSidebarActive, setIsSidebarActive] = useState(false);
    const [isHamburgActive, setIsHamburgActive] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const sectionLinks = [
        { label: "About Us", anchor: "about" },
        { label: "Services", anchor: "services" },
        { label: "Projects", anchor: "feature" },
        { label: "Awards", anchor: "awards" },
        { label: "Members", anchor: "team" },
        { label: "Pricing", anchor: "price" },
        { label: "Contact", anchor: "contact" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsHamburgActive(window.scrollY >= 100);
        };

        // Attach event listener
        window.addEventListener("scroll", handleScroll);

        // Cleanup function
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

    const handleSectionClick = (anchor: string) => {
        handleCloseClick();

        if (location.pathname === "/") {
            moveToSection(anchor);
            return;
        }

        navigate(`/#${anchor}`);
    };

    return (
        <>

            {/* hamburg-menu */}
            <div className="scroll-to-show-menu">
                <span className={`hamburg-menu ${isHamburgActive ? "active" : ""}`} onClick={handleHamburgClick}>
                    <span />
                    <span />
                    <span />
                </span>
            </div>

            {/* Sidebar */}
            <div className={`header-sidebar-wrap ${isSidebarActive ? "active" : ""}`}>
                <div className="header-sidebar-content">
                    <span className="close-header-sidebar" onClick={handleCloseClick}>
                        <i className="las la-times" />
                    </span>

                    {/* Sidebar image */}
                    <img src={sidebarbg} alt="sidebar" className="sidebar-shape" />
                    <div className="header-sidebar-top">
                        <ul>
                            <li>
                                <span>Based in Hanoi,</span>
                                <a href="mailto:email@example.com">E: MindBlowingArt2692@gmail.com</a>
                            </li>
                            <li>
                                <span>VietNam</span>
                                <a href="tel:+1234567890">(+84) 0123456789</a>
                            </li>
                        </ul>
                    </div>

                    {/* Sidebar menu */}
                    <nav className="sidebar-menu">
                        <ul className="menu" id="sidebar-menu-id">
                            {sectionLinks.map((link) => (
                                <li key={link.anchor}>
                                    <a
                                        href={`/#${link.anchor}`}
                                        onClick={(event) => {
                                            event.preventDefault();
                                            handleSectionClick(link.anchor);
                                        }}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div className="header-sidebar-bottom">
                        <ul>
                            <SocialShareV1 />
                        </ul>
                    </div>
                </div>
            </div>
        </>
    );
};

export default HeaderSidebar;
