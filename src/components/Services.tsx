import { motion } from "framer-motion";
import { services } from "../data/content";
import { useReveal } from "../hooks/useReveal";

function Services() {
  const reveal = useReveal();

  return (
    <section id="que-hago">
      <div className="wrap sec">
        <motion.h2 className="titulo-sec" {...reveal()}>
          Qué hago
        </motion.h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-x-8 gap-y-11">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              className="flex flex-col gap-2 border-t-[3px] border-ink pt-[18px]"
              {...reveal(index)}
            >
              <h3 className="titulo-item">{service.title}</h3>
              <p className="m-0 text-pretty leading-normal text-muted">{service.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
