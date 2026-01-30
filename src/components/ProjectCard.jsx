export default function ProjectCard({ project }) {
    const { title, subtitle, description, image, links, highlights } = project;

    return (
        <article className="group overflow-hidden rounded-2xl border border-white/10 bg-slate-900/40 shadow-sm transition hover:border-white/20">
            <div className="relative h-44 w-full overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
            </div>

            <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <h3 className="text-base font-semibold text-white">{title}</h3>
                        <p className="mt-1 text-sm text-slate-300">{subtitle}</p>
                    </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {description}
                </p>

                {highlights?.length ? (
                    <ul className="mt-4 flex flex-wrap gap-2">
                        {highlights.map((h) => (
                            <li
                                key={h}
                                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200"
                            >
                                {h}
                            </li>
                        ))}
                    </ul>
                ) : null}

                <div className="mt-5 flex gap-3">
                    {links?.live ? (
                        <a
                            className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-slate-950 hover:bg-slate-100"
                            href={links.live}
                            target="_blank"
                            rel="noreferrer"
                        >
                            Live
                        </a>
                    ) : (
                        <span className="rounded-xl bg-white/5 px-4 py-2 text-sm text-slate-400">
              Geen live link
            </span>
                    )}

                    {links?.github ? (
                        <a
                            className="rounded-xl border border-white/10 px-4 py-2 text-sm text-white hover:border-white/20"
                            href={links.github}
                            target="_blank"
                            rel="noreferrer"
                        >
                            GitHub
                        </a>
                    ) : null}
                </div>
            </div>
        </article>
    );
}
