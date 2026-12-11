import { useEffect, useRef, useState } from "react";
import { contact, navItems } from "../data/content";

// Marca en el menú la sección que ocupa la franja central de la pantalla.
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          const id = entry.target.id;
          if (entry.isIntersecting) setActive(id);
          else setActive((current) => (current === id ? null : current));
        }),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    navItems.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}

function Header() {
  const active = useActiveSection();
  const menu = useRef<HTMLDetailsElement>(null);

  // El menú desplegable se cierra con Escape o tocando afuera.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menu.current?.open) return;
      menu.current.open = false;
      menu.current.querySelector("summary")?.focus();
    };
    const onClick = (event: MouseEvent) => {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) menu.current.open = false;
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const closeMenu = () => {
    if (menu.current) menu.current.open = false;
  };

  return (
    <header className="sticky top-0 z-[8] flex min-h-[76px] items-center justify-between gap-6 bg-white px-edge mobile:min-h-[60px]">
      <p className="m-0 text-[22px] font-extrabold tracking-[-0.02em]">{contact.name}</p>

      <nav aria-label="Secciones" className="flex gap-6 tablet:hidden">
        {navItems.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "true" : undefined}
            className="relative inline-flex min-h-[44px] items-center text-[16px] font-semibold no-underline after:absolute after:inset-x-0 after:bottom-1.5 after:h-1 after:origin-left after:scale-x-0 after:bg-yellow after:transition-transform after:duration-[250ms] after:ease-out hover:after:scale-x-100 aria-[current=true]:after:scale-x-100 motion-reduce:after:transition-none"
          >
            {label}
          </a>
        ))}
      </nav>

      <details ref={menu} className="relative hidden tablet:block">
        <summary className="flex min-h-[44px] cursor-pointer list-none items-center font-bold [&::-webkit-details-marker]:hidden">
          Menú
        </summary>
        <nav
          aria-label="Secciones"
          className="absolute right-0 top-12 z-[6] box-content flex min-w-[180px] flex-col rounded-md border-2 border-ink bg-white px-6 py-2.5"
        >
          {navItems.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={closeMenu}
              className="inline-flex min-h-[44px] items-center text-[16px] font-semibold no-underline hover:underline hover:decoration-2 hover:underline-offset-[5px]"
            >
              {label}
            </a>
          ))}
        </nav>
      </details>
    </header>
  );
}

export default Header;
