import { motion } from "framer-motion";
import { certificateGroups, type ViewerDoc } from "../data/content";
import { useReveal } from "../hooks/useReveal";

type Props = {
  onOpenDoc: (doc: ViewerDoc, opener: HTMLElement) => void;
};

function ExpandIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 3H3v4M11 15h4v-4M3 3l5 5M15 15l-5-5" />
    </svg>
  );
}

function Certificates({ onOpenDoc }: Props) {
  const reveal = useReveal();

  return (
    <section id="certificados">
      <div className="wrap sec">
        <motion.h2 className="titulo-sec" {...reveal()}>
          Certificados
        </motion.h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-14 gap-y-12">
          {certificateGroups.map((group, index) => (
            <motion.div key={group.issuer} className="flex flex-col gap-2" {...reveal(index)}>
              <h3 className="titulo-item">{group.issuer}</h3>
              <ul className="m-0 list-none p-0">
                {group.items.map((certificate) => (
                  <li key={certificate.title}>
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      aria-label={`Ver certificado: ${certificate.title}`}
                      onClick={(event) =>
                        onOpenDoc(
                          {
                            title: `Certificado: ${certificate.title}, ${group.issuer}`,
                            image: certificate.image,
                          },
                          event.currentTarget,
                        )
                      }
                      className="flex min-h-[46px] w-full cursor-pointer items-center gap-3.5 border-b border-line-soft text-left leading-[1.35] transition-[padding,background-color] duration-200 ease-out hover:bg-yellow-soft hover:px-2.5 motion-reduce:transition-none"
                    >
                      <span className="flex-auto">{certificate.title}</span>
                      <span className="text-muted">{certificate.year}</span>
                      <span className="inline-flex">
                        <ExpandIcon />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certificates;
