import { useEffect, useState } from "react";

const SIZES = [14, 15, 16, 18, 20, 22];
const DEFAULT = { size: 16, scheme: "default", images: "show" };
const SCHEMES = [
  { id: "default", label: "Обычная" },
  { id: "black", label: "Чёрная" },
  { id: "blue", label: "Голубая" },
  { id: "beige", label: "Бежевая" },
  { id: "brown", label: "Коричневая" },
];
const IMAGES = [
  { id: "show", label: "Показать" },
  { id: "hide", label: "Скрыть" },
  { id: "gray", label: "Ч/б" },
];

function load() {
  try {
    return { ...DEFAULT, ...JSON.parse(localStorage.getItem("a11y") || "{}") };
  } catch {
    return DEFAULT;
  }
}

export default function AccessPanel({ open }) {
  const [s, setS] = useState(load);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--base", `${s.size}px`);
    s.scheme === "default" ? root.removeAttribute("data-scheme") : root.setAttribute("data-scheme", s.scheme);
    s.images === "show" ? root.removeAttribute("data-images") : root.setAttribute("data-images", s.images);
    localStorage.setItem("a11y", JSON.stringify(s));
  }, [s]);

  const idx = SIZES.indexOf(s.size);
  const step = (d) => setS({ ...s, size: SIZES[Math.min(SIZES.length - 1, Math.max(0, idx + d))] });

  return (
    <section className="a11y" aria-label="Версия для слабовидящих" hidden={!open}>
      <div className="container a11y-inner">
        <div>
          <p className="a11y-title">Размер шрифта {s.size} px</p>
          <div className="a11y-row">
            <button aria-label="Уменьшить шрифт" disabled={idx <= 0} onClick={() => step(-1)}>A −</button>
            <button aria-label="Увеличить шрифт" disabled={idx >= SIZES.length - 1} onClick={() => step(1)}>A +</button>
          </div>
        </div>
        <div>
          <p className="a11y-title">Цвета сайта</p>
          <div className="a11y-row">
            {SCHEMES.map((c) => (
              <button
                key={c.id}
                className={`swatch sw-${c.id}`}
                aria-label={c.label}
                title={c.label}
                aria-pressed={s.scheme === c.id}
                onClick={() => setS({ ...s, scheme: c.id })}
              >
                Ц
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="a11y-title">Изображения</p>
          <div className="a11y-row">
            {IMAGES.map((m) => (
              <button key={m.id} aria-pressed={s.images === m.id} onClick={() => setS({ ...s, images: m.id })}>
                {m.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="a11y-title">Дополнительно</p>
          <div className="a11y-row">
            <button className="reset-btn" onClick={() => setS(DEFAULT)}>Сбросить настройки</button>
          </div>
        </div>
      </div>
    </section>
  );
}
