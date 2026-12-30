import brandBar from "../assets/General/red-purple-green-horizontal.png"
type PageHeaderProps = {
    title: string; // Our Work, Meet the Community, Contact Us
    label?: string; // Society of Computer Scientists or University of the Philippines Manila
    centered?: boolean;
    labelBelow?: boolean;
};

export default function PageHeader({title, label, centered=false, labelBelow=false}: PageHeaderProps) {
    const labelRow = (
        <div className="flex items-center gap-2 font-display text-xs font-bold uppercase">
            <img src={brandBar} alt="" className="h-auto w-12 shrink-0"/>
            {label}
        </div>
    );

    return (
        <header className={`mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 py-10 text-text-primary-c 
            ${centered ? "items-center text-center uppercase" : "items-start"}`}
        >
            {!labelBelow && labelRow}   {/* Above the title, when labelBelow is false */}
            <h1 className="whitespace-pre-line text-h1-black md:text-display-black">{title}</h1>
            {labelBelow && labelRow}    {/* Below the title, when labelBelow is true */}
        </header>
    )
}