export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                <a href="#top" className="font-semibold tracking-tight text-white">
                    Neo Troenoapwiro
                </a>
                <nav className="flex items-center gap-4 text-sm text-slate-300">
                    <a className="hover:text-white" href="#projects">
                        Projecten
                    </a>
                    <a className="hover:text-white" href="#resume">
                        Opleiding & stages
                    </a>
                    <a className="hover:text-white" href="#contact">
                        Contact
                    </a>
                </nav>
            </div>
        </header>
    );
}
