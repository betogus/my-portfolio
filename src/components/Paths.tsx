import { contact, cv, paths, type ViewerDoc } from "../data/content";

type Props = {
  onOpenDoc: (doc: ViewerDoc, opener: HTMLElement) => void;
};

const block = "flex flex-col justify-between gap-5 pb-[52px] pt-12 mobile:px-5 mobile:pb-10 mobile:pt-9";
const title = "m-0 text-balance text-[32px] font-extrabold leading-[1.08] tracking-[-0.02em] motion-safe:animate-sube-puerta";
const text = "m-0 max-w-[30em] text-[18px] leading-[1.45] motion-safe:animate-sube-puerta";
const actions = "flex flex-wrap gap-3 motion-safe:animate-sube-puerta";
const button = "btn mobile:w-full";

// Los dos bloques: uno para empresas que buscan un desarrollador y otro para quien necesita una web.
function Paths({ onOpenDoc }: Props) {
  return (
    <section className="grid grid-cols-2 mobile:grid-cols-1">
      <div className={`${block} sobre-oscuro bg-ink pl-edge pr-14 text-white`}>
        <h2 className={title}>{paths.team.title}</h2>
        <p className={`${text} text-on-dark-muted`}>{paths.team.text}</p>
        <div className={actions}>
          <a className={`${button} btn-amarillo`} href="#experiencia">
            Ver mi experiencia
          </a>
          <a className={`${button} btn-borde`} href={contact.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <button
            type="button"
            className={`${button} btn-borde`}
            aria-haspopup="dialog"
            onClick={(event) => onOpenDoc(cv, event.currentTarget)}
          >
            Ver CV
          </button>
        </div>
      </div>

      <div className={`${block} bg-mist pl-14 pr-edge`}>
        <h2 className={title}>{paths.business.title}</h2>
        <p className={`${text} text-muted`}>{paths.business.text}</p>
        <div className={actions}>
          <a className={`${button} btn-oscuro`} href="#proyectos">
            Ver proyectos
          </a>
          <a className={`${button} btn-borde`} href="#contacto">
            Contacto
          </a>
        </div>
      </div>
    </section>
  );
}

export default Paths;
