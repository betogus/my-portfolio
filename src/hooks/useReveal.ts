import { useReducedMotion, type Variants } from "framer-motion";

const ease = [0.2, 0.8, 0.2, 1] as const;

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 34 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      opacity: { duration: 0.6, ease: "easeOut", delay },
      y: { duration: 0.7, ease, delay },
      delayChildren: delay,
    },
  }),
};

// Para hijos de un elemento con reveal: la captura se descubre de arriba hacia abajo.
export const uncoverVariants: Variants = {
  hidden: { clipPath: "inset(0% 0% 100% 0%)" },
  show: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 0.9, delay: 0.1, ease: [0.7, 0, 0.2, 1] },
    // Sin recorte al terminar, para que se vea el borde de la captura.
    transitionEnd: { clipPath: "none" },
  },
};

// Props para que un elemento motion aparezca al entrar en pantalla, una sola vez.
// Con "reducir movimiento" activado no anima nada.
export function useReveal() {
  const reduceMotion = useReducedMotion();

  return (index = 0) =>
    reduceMotion
      ? {}
      : {
          variants: revealVariants,
          initial: "hidden",
          whileInView: "show",
          viewport: { once: true, margin: "0px 0px -8% 0px" },
          custom: index * 0.08,
        };
}
