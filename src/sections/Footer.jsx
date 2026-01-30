export default function Footer() {
    return (
        <footer className="px-4 pb-10" id="contact">
            <div className="mx-auto max-w-6xl border-t border-white/10 pt-8">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <p className="text-sm text-slate-400">
                        © {new Date().getFullYear()} Neo Troenopawiro
                    </p>
                    <div className="flex gap-4 text-sm">
                        <a className="text-slate-300 hover:text-white" href="mailto:jou@mail.nl">
                            jjatroeno@gmail.com
                        </a>
                        <a className="text-slate-300 hover:text-white" href="https://github.com/tsusuru" target="_blank" rel="noreferrer">
                            GitHub
                        </a>
                        <a className="text-slate-300 hover:text-white" href="https://linkedin.com/in/username" target="_blank" rel="noreferrer">
                            LinkedIn
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
