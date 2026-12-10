/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  future: {
    // Los efectos al pasar el mouse no quedan pegados en pantallas táctiles.
    hoverOnlyWhenSupported: true,
  },
  theme: {
    // Cortes de la referencia, de mayor a menor para que el más chico gane.
    screens: {
      tablet: { max: "1060px" },
      mobile: { max: "760px" },
    },
    extend: {
      colors: {
        ink: "#16181D",
        yellow: { DEFAULT: "#FFC83D", soft: "#FFE7AB" },
        mist: "#EEF0F3",
        muted: "#4B5058",
        line: { DEFAULT: "#C6CAD0", soft: "#D9DCE1" },
        focus: "#1B4DDB",
        // Texto secundario y bordes sobre fondo oscuro.
        "on-dark": { muted: "#D5D8DD", border: "#7E858F" },
      },
      fontFamily: {
        sans: ['"Rethink Sans Variable"', "Arial", "sans-serif"],
      },
      spacing: {
        gutter: "clamp(20px, 5vw, 72px)",
        // Alinea un bloque a sangre con el contenido de 1200 px.
        edge: "max(clamp(20px, 5vw, 72px), calc((100vw - 1200px) / 2))",
      },
      keyframes: {
        sube: { from: { opacity: "0", transform: "translateY(30px)" } },
        abre: { from: { transform: "translateX(100%)" } },
        asoma: { from: { transform: "translateY(60%)" } },
        aparece: { from: { opacity: "0" } },
      },
      transitionTimingFunction: {
        suave: "cubic-bezier(.2,.8,.2,1)",
        cortina: "cubic-bezier(.7,0,.2,1)",
      },
      animation: {
        sube: "sube .75s cubic-bezier(.2,.8,.2,1) both",
        "sube-retrasada": "sube .75s .12s cubic-bezier(.2,.8,.2,1) both",
        "sube-puerta": "sube .7s .4s cubic-bezier(.2,.8,.2,1) both",
        abre: "abre .8s cubic-bezier(.7,0,.2,1) both",
        "aparece-foto": "aparece .8s cubic-bezier(.7,0,.2,1) both",
        asoma: "asoma .8s .35s cubic-bezier(.2,.8,.2,1) both",
        aparece: "aparece .2s ease-out",
        "sube-modal": "sube .3s cubic-bezier(.2,.8,.2,1)",
      },
    },
  },
  plugins: [],
};
