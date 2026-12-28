import { useState } from "react";
import { Link, NavLink } from "react-router-dom"; 
import siteConfig from "../data/siteConfig.json";
import SoComSciLogo from "../assets/About Us/socomsci-logo-oble.svg";

type NavItem = {
    id: number;
    label: string;
    url: string;
};

const navLinks: NavItem[] = [
    {id: 1, label: "Home", url: "/"},
    {id: 2, label: "About Us", url: "/about"},
    {id: 3, label: "Community", url: "/community"},
    {id: 4, label: "Our Work", url: "/ourwork"},
    {id: 5, label: "Contact Us", url: "/contact"},
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [showedClosedLabel, setShowClosedLabel] = useState(false);
    const closeMenu = () => setIsOpen(false);

    // "Join us" opens the form only when membership is open and there is a form link
    const canJoin = siteConfig.isMembershipOpen && siteConfig.membershipFormUrl !== "";

    return(
        <header className="w-full font-display text-text-primary">
            <nav className="mx-auto flex max-q-6xl flex-wrap items-center justify-between px-6 py-4">
                <Link to="/" onClick={closeMenu} className="flex items-center gap-2">
                    <img src={SoComSciLogo} alt="" className="h-12 w-12 rounded-full"/>
                    <span>
                        <span className="block text-xl leading-tight font-black">
                            UP SOCOMSCI
                        </span>
                        <span className="block text-xs leading-tight">
                            University of the Philippines Manila
                        </span>
                    </span>
                </Link>

                <button type = "button"
                    onClick = {() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                    aria-controls = "nav-menu"
                    aria-label = "Toggle menu"
                    className = "cursor-pointer text-2xl md:hidden"
                >
                    {isOpen ? "X" : "☰"}
                </button>

                <ul id = "nav-menu" 
                className = {`${isOpen ? "flex" : "hidden"} w-full flex-col items-center gap-2 pt-4 text-sm font-bold 
                    md:flex md:w-auto md:flex-row md:gap-1 md:pt-0 md:text-xs lg:gap-2 lg:text-sm`
                }>
                    {navLinks.map(({ id, label, url }) => (
                        <li key={id}>
                            <NavLink to={url} end={url === "/"}
                                className={({ isActive }) => `block rounded-full px-4 py-2 md:px-2 lg:px-4
                                    ${isActive ? "bg-surface-default shadow" : "hover:bg-surface-subtle"}`
                                }
                            >
                                {label}
                            </NavLink>
                        </li>
                    ))}

                    <li>
                        {canJoin ? (
                            <a href={siteConfig.membershipFormUrl}
                                target = "_blank" 
                                rel="noopener noreferrer"
                                onClick={closeMenu}
                                className="block rounded-full bg-brand-primary px-5 md:px-4 lg:px-5 py-2 text-text-white hover:opacity-90"
                            >
                                Join Us
                            </a>
                        ): (<button type="button"
                            onClick={() => setShowClosedLabel(true)}
                            className="block cursor-pointer rounded-full bg-brand-primary px-5 md:px-4 lg:px-5 py-2 text-text-white hover:opacity-90"
                        >
                            {showedClosedLabel ? siteConfig.membershipClosedLabel : "Join Us"}
                        </button>
                        )
                        }
                    </li>
                </ul>
            </nav>
        </header>
    );
}