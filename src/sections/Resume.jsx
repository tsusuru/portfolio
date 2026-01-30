export default function Resume() {
    return (
        <section className="px-4 py-14" id="resume">
            <div className="mx-auto max-w-6xl">
                <h2 className="text-2xl font-semibold text-white md:text-3xl">
                    Opleiding & stages
                </h2>
                <p className="mt-2 text-sm text-slate-300">
                    Overzicht van mijn achtergrond.
                </p>

                <div className="mt-8 grid gap-6 md:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
                        <h3 className="text-base font-semibold text-white">Opleiding</h3>
                        <div className="mt-4 space-y-4 text-sm text-slate-300">
                            <div>
                                <div className="text-white">
                                    Software Development (MBO 4)
                                </div>
                                <div className="text-slate-300">ROC Mondriaan</div>
                                <div className="text-slate-400">Periode: vul zelf in</div>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
                        <h3 className="text-base font-semibold text-white">Stages</h3>
                        <div className="mt-4 space-y-4 text-sm text-slate-300">
                            <div>
                                <div className="text-white">Stageplek 1</div>
                                <div className="text-slate-300">Bedrijf • Functie</div>
                                <div className="text-slate-400">Periode: vul zelf in</div>
                                <p className="mt-2">
                                    2–3 zinnen: wat deed je, welke skills, welke impact.
                                </p>
                            </div>

                            <div>
                                <div className="text-white">Stageplek 2</div>
                                <div className="text-slate-300">Bedrijf • Functie</div>
                                <div className="text-slate-400">Periode: vul zelf in</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
