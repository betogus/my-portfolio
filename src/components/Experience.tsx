import { motion } from "framer-motion";
import { experience } from "../data/content";
import { useReveal } from "../hooks/useReveal";

function Experience() {
  const reveal = useReveal();

  return (
    <section id="experiencia" className="bg-mist">
      <div className="wrap sec">
        <motion.h2 className="titulo-sec" {...reveal()}>
          Experiencia
        </motion.h2>
        <div className="flex flex-col gap-12">
          {experience.map(({ year, jobs }) => (
            <div key={year} className="grid grid-cols-[190px_minmax(0,1fr)] gap-6 mobile:grid-cols-1 mobile:gap-2">
              <motion.h3
                className="m-0 pt-[22px] text-[40px] font-extrabold leading-none tracking-[-0.025em] mobile:pt-0"
                {...reveal()}
              >
                {year}
              </motion.h3>
              <ul className="lista">
                {jobs.map((job, index) => (
                  <motion.li
                    key={job.name}
                    className="fila grid-cols-[minmax(0,1.15fr)_minmax(0,1.1fr)_minmax(0,1fr)] items-baseline mobile:grid-cols-1 mobile:gap-0.5"
                    {...reveal(index)}
                  >
                    <h4 className="titulo-item">
                      {job.url ? (
                        <a
                          href={job.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="-my-2 inline-block py-2 underline decoration-2 underline-offset-4"
                        >
                          {job.name}
                        </a>
                      ) : (
                        job.name
                      )}
                    </h4>
                    <p className="m-0 text-[19px] leading-[1.4]">{job.role}</p>
                    <p className="m-0 leading-normal text-muted">{job.tools}</p>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
