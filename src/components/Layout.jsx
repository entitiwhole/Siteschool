import { useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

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

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="logo" onClick={() => setOpen(false)}>
            МБОУ «Малосалаирская СОШ»
          </Link>
          <button
            className="menu-toggle"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : "☰"}
          </button>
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
          {children}
        </motion.main>
      </AnimatePresence>

      <footer className="site-footer">
        <div className="container">
          <p>МБОУ «Малосалаирская средняя общеобразовательная школа»</p>
          <p>652774, Кемеровская область — Кузбасс, Гурьевский район, с. Малая Салаирка, ул. Трактовая, 1а</p>
          <p>Тел.: +7 (384) 633 1267 · malaya.school@mail.ru</p>
        </div>
      </footer>
    </>
  );
}
