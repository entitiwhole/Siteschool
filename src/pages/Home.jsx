import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Reveal from "../components/Reveal.jsx";
import { NEWS } from "../data/news.js";
import { USEFUL } from "../data/links.js";
import schoolImg from "../assets/2.webp";
import nameImg from "../assets/15.webp";
import classImg from "../assets/980.webp";

const sections = [
  { title: "Ученикам", text: "Мероприятия, объединения, олимпиады и школьные клубы.", to: "/news" },
  { title: "Родителям", text: "Приём в школу, питание, документы и обращения.", to: "/contacts" },
  { title: "Учителям и руководству", text: "Состав педагогического коллектива и администрации.", to: "/teachers" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Портал МБОУ «Малосалаирская СОШ»
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Новости, руководство, документы и контакты — всё в одном месте.
            </motion.p>
            <div className="hero-actions">
              <Link to="/news" className="hero-btn">Новости школы</Link>
              <Link to="/contacts#feedback" className="hero-btn hero-btn-ghost">Написать обращение</Link>
              <Link to="/teachers" className="hero-badge" aria-label="Учителя и руководство">Учителя →</Link>
            </div>
          </div>
          <motion.img
            className="hero-photo"
            src={schoolImg}
            alt="Здание МБОУ «Малосалаирская СОШ»"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          />
        </div>
      </section>

      <section className="container">
        <p className="eyebrow">Разделы портала</p>
        <h2>Выберите, что вам нужно</h2>
        <div className="cards">
          {sections.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <Link className="card card-link tile" to={s.to}>
                <span className="tile-num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="tile-arrow" aria-hidden="true">→</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container">
        <Reveal>
          <figure className="name-banner">
            <img src={nameImg} alt="Наша школа носит имя Никитенко Ивана Павловича" loading="lazy" />
          </figure>
        </Reveal>
      </section>

      <section className="container">
        <Reveal>
          <div className="feedback">
            <div>
              <h2>Есть предложение, как сделать школу лучше?</h2>
              <p>Напишите о проблеме или идее — администрация ответит на обращение.</p>
            </div>
            <Link to="/contacts#feedback" className="feedback-btn">Написать обращение</Link>
          </div>
        </Reveal>
      </section>

      <section className="container news-layout">
        <div>
          <p className="eyebrow">Школьная жизнь</p>
          <h2>Последние новости</h2>
          <div className="cards">
            {NEWS.slice(0, 3).map((n, i) => (
              <Reveal key={n.id} delay={i * 0.1}>
                <article className="card">
                  {i === 0 && <img className="card-img" src={classImg} alt="Урок в школе" loading="lazy" />}
                  <p className="date">{n.date}</p>
                  <h3>{n.title}</h3>
                  <p>{n.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Link to="/news" className="more-link">Все новости →</Link>
        </div>
        <aside className="useful">
          <h2>Полезное</h2>
          <ul>
            {USEFUL.map((u) => (
              <li key={u.title}><Link to={u.to}>{u.title}</Link></li>
            ))}
          </ul>
        </aside>
      </section>
    </>
  );
}
