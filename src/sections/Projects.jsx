import ProjectCard from "../components/ProjectCard.jsx";
import { projects } from "../data/projects.js";

export default function Projects() {
    return (
        <section className="px-4 py-14" id="projects">
            <div className="mx-auto max-w-6xl">
                <div className="flex items-end justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-semibold text-white md:text-3xl">
                            Projecten
                        </h2>
                        <p className="mt-2 text-sm text-slate-300">
                            Een selectie van wat ik gebouwd heb.
                        </p>
                    </div>
                </div>

                <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((p) => (
                        <ProjectCard key={p.title} project={p} />
                    ))}
                </div>
            </div>
        </section>
    );
}
