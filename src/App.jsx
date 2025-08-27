import React from 'react';
import JobOpenings from './components/JobOpenings.jsx';
import OurValues from './components/OurValues.jsx';

export default function App() {
  return (
    <div className="page">
      <SiteHeader />
      <main className="container">
        <Hero />
        <Stats />
        <OurValues />

        <section className="section">
          <h2 id="careers" className="section-title">
            Открытые вакансии
          </h2>
          <p className="muted">
            Данные будут загружаться с публичного API. Обработай состояния и добавь поиск/refresh.
          </p>
          <JobOpenings />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function SiteHeader() {
  return (
    <header className="header">
      <div className="container header-row">
        <div className="brand">
          <div className="logo" aria-hidden />
          <span className="brand-name">Northwind Labs</span>
        </div>
        <nav className="nav">
          <a href="#about">О нас</a>
          <a href="#values">Ценности</a>
          <a href="#careers">Карьера</a>
          <a href="#contact">Контакты</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <h1>Цифровые продукты для реального бизнеса</h1>
        <p>
          Проектируем и создаём веб-решения, которые масштабируются и приносят ценность
          пользователям.
        </p>
        <div className="hero-actions">
          <button className="btn primary">Посмотреть кейсы</button>
          <button className="btn">Присоединиться к нам</button>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const items = [
    { label: 'Uptime', value: '99.98%' },
    { label: 'Users', value: '250k' },
    { label: 'APIs', value: '42' },
    { label: 'Latency', value: '<120ms' },
  ];
  return (
    <section className="section">
      <div className="stats-grid" role="list" aria-label="Ключевые показатели">
        {items.map((i) => (
          <div className="card stat" role="listitem" key={i.label}>
            <div className="stat-value">{i.value}</div>
            <div className="stat-label">{i.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container footer-row">
        <div>© {new Date().getFullYear()} Northwind Labs</div>
        <div className="footer-links">
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
        </div>
      </div>
    </footer>
  );
}
