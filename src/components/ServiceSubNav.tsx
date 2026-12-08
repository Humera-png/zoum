import { useEffect, useState } from "react";

type Item = { id: string; label: string };

// Lists the page's real sections (every <Section>, which carries data-kicker),
// so the menu never points at a section the page doesn't have.
export function ServiceSubNav() {
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState("");

  useEffect(() => {
    const found = Array.from(document.querySelectorAll<HTMLElement>("main section[data-kicker]"))
      .map((el) => ({ id: el.id, label: el.querySelector("h2")?.textContent?.trim() ?? "" }))
      .filter((s) => s.id && s.label);
    setItems(found);

    const onScroll = () => {
      let cur = found[0]?.id ?? "";
      for (const s of found) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < 200) cur = s.id;
      }
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <aside className="hidden lg:block sticky top-28 h-fit">
      <nav aria-label="On this page" className="w-48 border-l border-border">
        <div className="text-xs font-medium text-muted-foreground pl-4 pb-3">On this page</div>
        {items.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={`-ml-px block border-l-2 pl-4 py-1.5 text-sm transition ${
              active === s.id
                ? "border-[var(--brand)] text-foreground font-medium"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {s.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
