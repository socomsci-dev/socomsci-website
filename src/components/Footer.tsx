import siteConfig from "../data/siteConfig.json";
import mascot from "../assets/General/mascot-placeholder.png";   // Replace the path for the real mascot image
import EmailIcon from "../assets/Home/ui-icon-email.svg";
import FacebookIcon from "../assets/Home/ui-icon-facebook.svg";
import InstagramIcon from "../assets/Home/ui-icon-instagram.svg";
import LinkedInIcon from "../assets/Home/ui-icon-linkedin.svg";
import greenGradient from "../assets/General/green-gradient.svg";

type LinkItem = {
    id: number;
    label: string;
    name: string;
    url: string;
    icon: string;
};

const Links: LinkItem[] = [ 
    // To change the email or URLs, edit src/data/siteConfig.json
    // To change the text shown on the page, edit "name" here
    {id: 1, label: "Email", name: siteConfig.email, url: `mailto:${siteConfig.email}`, icon: EmailIcon},       
    {id: 2, label: "Facebook", name: "facebook.com/UP.SOCOMSCI", url: siteConfig.facebookUrl, icon: FacebookIcon}, 
    {id: 3, label: "Instagram", name: "instagram.com/upsocomsci", url: siteConfig.instagramUrl, icon: InstagramIcon},
    {id: 4, label: "LinkedIn", name: "UP Society of Computer Scientists", url: siteConfig.linkedinUrl, icon: LinkedInIcon},
]

export default function Footer() {
    return(
        <footer className="w-full pt-64 pb-8 bg-size-[100%_100%] bg-bottom bg-no-repeat text-text-primary"
            style={{ backgroundImage: `url("${greenGradient}")`}}
        >
            <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 md:flex-row md:items-center lg:gap-8">
                <div className="flex items-center gap-4 md:flex-1">
                    <img src={mascot} alt="" className="h-24 w-auto shrink-0 lg:h-28"/>

                    <div>
                        <h2 className="text-h3-black">Partner with us?</h2>
                        <p className="mt-1 max-w-xs text-sm">
                            Work with UP SOCOMSCI on events, sponsorships, and projects.
                        </p>
                    </div>
                </div>

                <ul className="grid gap-x-4 gap-y-3 text-sm min-[480px]:grid-flow-col min-[480px]:grid-rows-2 md:text-xs lg:gap-x-8 lg:text-sm">
                    {Links.map(({ id, label, name, url, icon }) => {
                        const isExternal = url.startsWith("http");

                        return (
                            <li key={id}>
                                <a href={url} target={isExternal ? "_blank" : undefined}
                                    rel={isExternal ? "noopener noreferrer" : undefined}
                                    className="group block"                            
                                >
                                    <span className="flex items-center gap-2 font-bold">
                                        <img src={icon} alt="" className="h-4 w-4 object-contain"/>
                                        {label}
                                    </span>
                                    <span className="group-hover:underline">
                                        {name}
                                    </span>
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </footer>
    );
}
