import { useEffect, useRef, type KeyboardEvent, type MouseEvent } from "react";
import type { ViewerDoc } from "../data/content";

type Props = {
  doc: ViewerDoc;
  onClose: () => void;
};

// Ventana para ver un certificado o el CV. Se cierra con el botón, con Escape o tocando afuera,
// y mantiene el foco adentro mientras está abierta.
function DocViewer({ doc, onClose }: Props) {
  const dialog = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      onClose();
      return;
    }
    if (event.key !== "Tab" || !dialog.current) return;
    const focusable = [...dialog.current.querySelectorAll<HTMLElement>("a[href], button")];
    const current = focusable.indexOf(document.activeElement as HTMLElement);
    event.preventDefault();
    focusable[(current + (event.shiftKey ? -1 : 1) + focusable.length) % focusable.length].focus();
  };

  const onBackdropClick = (event: MouseEvent) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-labelledby="visor-titulo"
      onKeyDown={onKeyDown}
      onClick={onBackdropClick}
      className="fixed inset-0 z-20 flex items-center justify-center bg-ink/[.82] p-5 motion-safe:animate-aparece"
    >
      <div className="flex max-h-[min(100%,900px)] w-[min(860px,100%)] flex-col overflow-hidden rounded-lg bg-white motion-safe:animate-sube-modal">
        <div className="flex items-center justify-between gap-4 py-3 pl-[22px] pr-3">
          <p id="visor-titulo" className="m-0 font-bold leading-[1.3]">
            {doc.title}
          </p>
          <div className="flex items-center gap-3">
            {doc.pdf && (
              <a className="link" href={doc.pdf} target="_blank" rel="noopener noreferrer">
                Abrir PDF
              </a>
            )}
            <button ref={closeButton} type="button" className="btn btn-oscuro min-h-[44px] px-[18px]" onClick={onClose}>
              Cerrar
            </button>
          </div>
        </div>
        <div className="min-h-0 overflow-auto">
          <img src={doc.image} alt={doc.title} className="block h-auto w-full" />
        </div>
      </div>
    </div>
  );
}

export default DocViewer;
