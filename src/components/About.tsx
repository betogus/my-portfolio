import { motion } from "framer-motion";
import { about } from "../data/content";
import { useReveal } from "../hooks/useReveal";

function About() {
  const reveal = useReveal();

  return (
    <section id="sobre-mi">
      <div className="wrap sec grid grid-cols-[360px_minmax(0,1fr)] gap-10 mobile:grid-cols-1 mobile:gap-5">
        <motion.h2 className="titulo-sec" {...reveal()}>
          Sobre mí
        </motion.h2>
        <motion.div className="flex max-w-[38em] flex-col gap-[22px]" {...reveal()}>
          <p className="m-0 text-pretty text-[clamp(21px,1.9vw,26px)] leading-[1.38] tracking-[-0.01em]">{about.lead}</p>
          <p className="m-0 text-pretty leading-[1.55] text-muted">{about.body}</p>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
