import { contact } from "../data/content";

// Solo en celular: botón de WhatsApp siempre visible abajo.
function WhatsAppBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[5] hidden border-t border-line bg-white px-5 py-2.5 mobile:block">
      <a className="btn btn-oscuro w-full" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
        Escribime por WhatsApp
      </a>
    </div>
  );
}

export default WhatsAppBar;
