import { motion } from "framer-motion";
import { skills } from "../data/content";
import { useReveal } from "../hooks/useReveal";

function Skills() {
  const reveal = useReveal();

  return (
    <section id="habilidades">
      <div className="wrap sec">
        <motion.h2 className="titulo-sec" {...reveal()}>
          Habilidades
        </motion.h2>
        <ul className="lista">
          {skills.map((skill, index) => (
            <motion.li
              key={skill.category}
              className="fila grid-cols-[340px_minmax(0,1fr)] py-5 mobile:grid-cols-1"
              {...reveal(index)}
            >
              <h3 className="titulo-item">{skill.category}</h3>
              <p className="m-0 text-pretty text-[20px] leading-normal mobile:text-[18px]">{skill.items}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Skills;
