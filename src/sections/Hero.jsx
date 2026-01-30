export default function Hero() {
    return (
        <section className="px-4 pt-14" id="top">
            <div className="mx-auto max-w-6xl">
                <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-8 md:p-12">
                    <p className="text-sm text-slate-300">Portfolio</p>
                    <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-5xl">
                        Hallo, ik ben <span className="text-slate-200">Neo Troenoapwiro</span>.
                        <br />
                        Ik ben een Creatieve Technoloog.
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                        TODO :Korte intro: waar ben je goed in, wat zoek je, wat voor projecten
                        maak je.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                        <a
                            href="#projects"
                            className="rounded-xl bg-white px-5 py-3 text-sm font-medium text-slate-950 hover:bg-slate-100"
                        >
                            Bekijk projecten
                        </a>
                        <a
                            href="#contact"
                            className="rounded-xl border border-white/10 px-5 py-3 text-sm font-medium text-white hover:border-white/20"
                        >
                            Contact
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
