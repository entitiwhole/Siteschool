import { useState } from "react";
import Reveal from "../components/Reveal.jsx";

export default function Contacts() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    e.target.reset();
  }

  return (
    <div className="container">
      <h1>Контакты</h1>
      <div className="cards">
        <Reveal>
          <div className="card">
            <h3>Адрес</h3>
            <p>652774, Кемеровская область — Кузбасс, Гурьевский район, с. Малая Салаирка, ул. Трактовая, 1а</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="card">
            <h3>Телефон и e-mail</h3>
            <p>+7 (384) 633 1267</p>
            <p>malaya.school@mail.ru</p>
          </div>
        </Reveal>
      </div>

      <h2 id="feedback">Обращение в школу</h2>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>ФИО <input type="text" name="name" required /></label>
        <label>Телефон <input type="tel" name="phone" required /></label>
        <label>E-mail <input type="email" name="email" /></label>
        <label>Сообщение <textarea name="message" rows="5" required /></label>
        <button type="submit">Отправить</button>
      </form>
      {sent && (
        <p className="note" role="status">
          Спасибо! Обращение принято (демо-режим, на сервер не отправляется).
        </p>
      )}
    </div>
  );
}
