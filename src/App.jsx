import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";

// Остальные страницы подгружаются по требованию — быстрее первая загрузка
const About = lazy(() => import("./pages/About.jsx"));
const Teachers = lazy(() => import("./pages/Teachers.jsx"));
const News = lazy(() => import("./pages/News.jsx"));
const Contacts = lazy(() => import("./pages/Contacts.jsx"));

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Layout>
        <Suspense fallback={<div className="container loading">Загрузка…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/teachers" element={<Teachers />} />
            <Route path="/news" element={<News />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="*" element={<div className="container"><h1>Страница не найдена</h1></div>} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}
