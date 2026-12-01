import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "../components/Reveal.jsx";
import { DIRECTOR, TEACHERS } from "../data/staff.js";

export default function Teachers() {
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("");

  const subjects = useMemo(
    () => [...new Set(TEACHERS.map((t) => t.subject))].sort(),
    []
  );

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TEACHERS.filter(
      (t) =>
        (!subject || t.subject === subject) &&
        (!q || t.name.toLowerCase().includes(q) || t.subject.toLowerCase().includes(q))
    );
  }, [query, subject]);

  return (
    <div className="container">
      <h1>Учителя и руководство</h1>

      <Reveal>
        <h2>Руководство</h2>
        <div className="card director">
          <h3>{DIRECTOR.name}</h3>
          <p><strong>{DIRECTOR.position}</strong></p>
          <p>Тел.: {DIRECTOR.phone}</p>
          <p>E-mail: {DIRECTOR.email}</p>
        </div>
      </Reveal>

      <h2>Педагогический коллектив</h2>
      <div className="filters">
        <input
          type="search"
          placeholder="Поиск по фамилии или предмету"
          aria-label="Поиск"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select aria-label="Фильтр по предмету" value={subject} onChange={(e) => setSubject(e.target.value)}>
          <option value="">Все предметы</option>
          {subjects.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="cards">
        <AnimatePresence>
          {list.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="card"
            >
              <h3>{t.name}</h3>
              <p>{t.position}</p>
              <p>Предмет: {t.subject}</p>
              <p>Классы: {t.classes}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      {list.length === 0 && <p className="empty">Никого не найдено.</p>}
    </div>
  );
}
