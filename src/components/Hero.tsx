import { hero } from "../data/content";

// Entrada: se desliza el bloque amarillo desde la derecha, sube la foto y aparece el texto.
function Hero() {
  return (
    <section className="grid grid-cols-[minmax(0,1fr)_500px] motion-safe:overflow-clip tablet:grid-cols-[minmax(0,1fr)_40%] mobile:grid-cols-1">
      <div className="flex flex-col justify-center gap-[26px] py-10 pl-edge pr-14 mobile:gap-4 mobile:px-5 mobile:pb-7 mobile:pt-6">
        <h1 className="m-0 text-balance text-[clamp(40px,4.6vw,68px)] font-extrabold leading-[1.01] tracking-[-0.025em] motion-safe:animate-sube">
          {hero.title}
        </h1>
        <p className="m-0 max-w-[34em] text-[21px] leading-[1.45] text-muted motion-safe:animate-sube-retrasada mobile:text-[18px]">
          {hero.text}
        </p>
      </div>
      <div className="flex h-[560px] items-end justify-center overflow-hidden bg-yellow motion-safe:animate-abre mobile:h-[420px] mobile:motion-safe:animate-aparece-foto">
        <img
          src={hero.photo}
          alt={hero.photoAlt}
          width={1107}
          height={1458}
          className="block h-[94%] w-auto max-w-none motion-safe:animate-asoma"
        />
      </div>
    </section>
  );
}

export default Hero;
