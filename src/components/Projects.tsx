import { motion } from "framer-motion";
import { moreProjects, projects, type Project } from "../data/content";
import { uncoverVariants, useReveal } from "../hooks/useReveal";

const grid = "grid gap-x-8 gap-y-14";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reveal = useReveal();
  const linkText = project.link === "web" ? "Ver web" : "Código";
  const linkLabel = project.link === "web" ? `Ver web de ${project.name}` : `Código de ${project.name}`;

  return (
    <motion.article className="group flex flex-col gap-[18px]" {...reveal(index)}>
      <motion.div className="overflow-hidden rounded-md shadow-[0_0_0_1px_#D9DCE1]" variants={uncoverVariants}>
        {/* La captura repite el enlace de abajo, así que queda fuera del teclado y del lector de pantalla. */}
        <a href={project.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="block">
          <img
            src={project.image}
            alt={`Captura de la web de ${project.name}`}
            loading="lazy"
            className={`block aspect-[16/10] w-full object-cover transition-transform duration-[350ms] ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
              project.imagePosition === "left top" ? "object-left-top" : "object-top"
            }`}
          />
        </a>
      </motion.div>
      <div className="flex items-start justify-between gap-5">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <h3 className="titulo-item">{project.name}</h3>
            {project.tag && (
              <span className="rounded-md border-2 border-ink px-2.5 py-1.5 text-[15px] font-bold leading-none">
                {project.tag}
              </span>
            )}
          </div>
          <p className="mb-0 mt-1 text-muted">
            {project.description} <strong className="font-bold text-ink">{project.tool}</strong>
          </p>
        </div>
        <a className="link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={linkLabel}>
          {linkText}
        </a>
      </div>
    </motion.article>
  );
}

function Projects() {
  const reveal = useReveal();

  return (
    <section id="proyectos" className="bg-mist">
      <div className="wrap sec">
        <motion.h2 className="titulo-sec" {...reveal()}>
          Proyectos
        </motion.h2>
        <div className={`${grid} grid-cols-[repeat(auto-fit,minmax(min(460px,100%),1fr))]`}>
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
        {moreProjects.length > 0 && (
          <>
            <h3 className="m-0 mt-8 text-[32px] font-extrabold leading-[1.1] tracking-[-0.02em]">Más proyectos</h3>
            <div className={`${grid} grid-cols-[repeat(auto-fill,minmax(min(460px,100%),1fr))]`}>
              {moreProjects.map((project, index) => (
                <ProjectCard key={project.name} project={project} index={index} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default Projects;
