import { motion } from "framer-motion";
import { contact, cv, type ViewerDoc } from "../data/content";
import { useReveal } from "../hooks/useReveal";

type Props = {
  onOpenDoc: (doc: ViewerDoc, opener: HTMLElement) => void;
};

const footerLink =
  "inline-flex min-h-[44px] cursor-pointer items-center font-semibold text-white underline underline-offset-[5px]";

function Contact({ onOpenDoc }: Props) {
  const reveal = useReveal();

  return (
    <section id="contacto" className="sobre-oscuro bg-ink text-white">
      {/* En celular deja lugar para el botón fijo de WhatsApp. */}
      <div className="wrap sec mobile:pb-[130px]">
        <motion.h2 className="titulo-sec text-[clamp(40px,5.4vw,76px)]" {...reveal()}>
          Contacto
        </motion.h2>
        <div className="flex flex-wrap gap-3">
          <a className="btn btn-amarillo mobile:w-full" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
            Escribime por WhatsApp
          </a>
          <a className="btn btn-borde mobile:w-full" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </div>
        <div className="flex flex-wrap gap-x-7 gap-y-2">
          <a className={footerLink} href={contact.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className={footerLink} href={contact.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <button
            type="button"
            className={footerLink}
            aria-haspopup="dialog"
            onClick={(event) => onOpenDoc(cv, event.currentTarget)}
          >
            CV in English
          </button>
        </div>
      </div>
    </section>
  );
}

export default Contact;
