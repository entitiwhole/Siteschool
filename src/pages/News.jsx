import Reveal from "../components/Reveal.jsx";
import { NEWS } from "../data/news.js";

export default function News() {
  return (
    <div className="container">
      <h1>Новости</h1>
      <div className="cards">
        {NEWS.map((n, i) => (
          <Reveal key={n.id} delay={i * 0.08}>
            <article className="card">
              {n.img && <img className="card-img" src={n.img} alt={n.title} loading="lazy" />}
              <p className="date">{n.date}</p>
              <h3>{n.title}</h3>
              <p>{n.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
