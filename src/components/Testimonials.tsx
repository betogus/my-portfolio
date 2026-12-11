import { motion } from "framer-motion";
import { clientTestimonials, teamTestimonials, type Testimonial } from "../data/content";
import { useReveal } from "../hooks/useReveal";

function TestimonialList({ items }: { items: Testimonial[] }) {
  const reveal = useReveal();

  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-10">
      {items.map((item, index) => (
        <motion.figure key={item.name} className="m-0 flex flex-col justify-between gap-5" {...reveal(index)}>
          <blockquote className="m-0 text-pretty text-[21px] font-medium leading-[1.42]">“{item.quote}”</blockquote>
          <figcaption>
            <strong className="block font-extrabold">{item.name}</strong>
            {item.role}
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}

function Testimonials() {
  const reveal = useReveal();

  return (
    <section id="testimonios" className="bg-yellow">
      <div className="wrap sec">
        <motion.h2 className="titulo-sec" {...reveal()}>
          Testimonios
        </motion.h2>
        <h3 className="titulo-item">Compañeros de equipo</h3>
        <TestimonialList items={teamTestimonials} />
        {/* "Clientes" aparece cuando haya testimonios cargados en content.ts. */}
        {clientTestimonials.length > 0 && (
          <>
            <h3 className="titulo-item mt-4">Clientes</h3>
            <TestimonialList items={clientTestimonials} />
          </>
        )}
      </div>
    </section>
  );
}

export default Testimonials;
