import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { GOV_LINKS } from "../data/links.js";
import ErrorBoundary from "./ErrorBoundary.jsx";
import logoImg from "../assets/1235.webp";

const links = [
  { to: "/", label: "Главная", end: true },
  { to: "/about", label: "О школе" },
  { to: "/teachers", label: "Учителя и руководство" },
  { to: "/news", label: "Новости" },
  { to: "/contacts", label: "Контакты" },
];

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const [largeText, setLargeText] = useState(() => localStorage.getItem("largeText") === "1");

  useEffect(() => {
    document.documentElement.classList.toggle("large-text", largeText);
    localStorage.setItem("largeText", largeText ? "1" : "0");
  }, [largeText]);

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="logo" onClick={() => setOpen(false)}>
            <img src={logoImg} alt="" className="logo-img" width="44" height="44" />
            <span>МБОУ «Малосалаирская СОШ»</span>
          </Link>
          <div className="header-actions">
            <button
              className="text-toggle"
              aria-pressed={largeText}
              aria-label="Увеличить шрифт"
              onClick={() => setLargeText(!largeText)}
            >
              Аа
            </button>
            <button
              className="menu-toggle"
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? "✕" : "☰"}
            </button>
          </div>
          <nav className={`main-nav ${open ? "open" : ""}`}>
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) => (isActive ? "active" : undefined)}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <ErrorBoundary key={location.pathname}>{children}</ErrorBoundary>
        </motion.main>
      </AnimatePresence>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <h2>Разделы</h2>
            <ul>
              {links.map((l) => (
                <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Контакты</h2>
            <p>652774, Кемеровская область — Кузбасс, Гурьевский район, с. Малая Салаирка, ул. Трактовая, 1а</p>
            <p>+7 (384) 633 1267</p>
            <p>malaya.school@mail.ru</p>
          </div>
          <div>
            <h2>Полезные ссылки</h2>
            <ul>
              {GOV_LINKS.map((g) => (
                <li key={g.href}>
                  <a href={g.href} target="_blank" rel="noopener noreferrer">{g.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>МБОУ «Малосалаирская средняя общеобразовательная школа»</p>
        </div>
      </footer>
    </>
  );
}
