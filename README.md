# Siteschool — портал МБОУ «Малосалаирская СОШ»

Сайт на React + Vite с анимациями (framer-motion).

**Ссылка на сайт:** https://entitiwhole.github.io/Siteschool/

## Запуск

```bash
npm install
npm run dev       # разработка
npm run build     # сборка в dist/
```

## Структура

- `src/pages/` — страницы (главная, о школе, учителя, новости, контакты)
- `src/data/` — данные о сотрудниках и новостях (правятся в одном месте)
- `src/components/` — шапка/подвал и компонент плавного появления `Reveal`
- `.github/workflows/deploy.yml` — автоматическая публикация на GitHub Pages при push в `main`

Заглушки «ФИО ... (уточнить)» в `src/data/staff.js` нужно заменить реальными данными.
