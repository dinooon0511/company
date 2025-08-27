import React, { useEffect, useMemo, useState } from 'react';

const API_URL = 'https://dummyjson.com/products?limit=8';
export default function JobOpenings() {
  /** @type {['idle'|'loading'|'error'|'success', import('react').Dispatch<any>]} */
  const [status, setStatus] = useState('idle');
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetchJobs();
  }, []);

  async function fetchJobs() {
    try {
      setStatus('loading');
      setError(null);
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setItems(Array.isArray(data.products) ? data.products : []);
      setStatus('success');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error');
      setStatus('error');
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((p) =>
      String(p.title || '')
        .toLowerCase()
        .includes(q),
    );
  }, [items, query]);

  return (
    <div className="stack-4">
      <div className="toolbar">
        <input
          className="input"
          placeholder="Поиск по названию…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Поиск вакансий"
        />
        <button className="btn" onClick={fetchJobs} disabled={status === 'loading'}>
          Refresh
        </button>
      </div>

      {status === 'loading' && <LoadingGrid count={4} />}

      {status === 'error' && (
        <div className="card error">
          <div className="error-title">Не удалось загрузить вакансии</div>
          <div className="error-text">{String(error)}</div>
          <button className="btn danger" onClick={fetchJobs}>
            Повторить попытку
          </button>
        </div>
      )}

      {status === 'success' &&
        (filtered.length > 0 ? (
          <ul className="grid" role="list">
            {filtered.map((p) => (
              <li className="card job" role="listitem" key={p.id}>
                <div className="job-head">
                  <div>
                    <h3 className="job-title">{p.title}</h3>
                    <div className="muted small">Отдел: {p.brand || 'General'}</div>
                  </div>
                  <div className="badge">{Intl.NumberFormat().format(p.price)}$</div>
                </div>
                <p className="job-desc">
                  {String(p.description || '').slice(0, 120)}
                  {String(p.description || '').length > 120 ? '…' : ''}
                </p>
                <div className="job-actions">
                  <button className="btn primary small">Откликнуться</button>
                  <button className="btn small">Подробнее</button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="card empty">
            <div className="empty-title">Ничего не найдено</div>
            <div className="muted">Попробуй другой запрос или очисти поиск.</div>
          </div>
        ))}
    </div>
  );
}

function LoadingGrid({ count = 4 }) {
  return (
    <div className="grid" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div className="card skeleton" key={i}>
          <div className="sk-line w-30" />
          <div className="sk-line w-20" />
          <div className="sk-block" />
          <div className="sk-actions">
            <div className="sk-btn" />
            <div className="sk-btn" />
          </div>
        </div>
      ))}
    </div>
  );
}
