import ValueCard from './ValueCard';

export default function OurValues() {
  const values = [
    { title: 'Надёжность', desc: 'Стабильно поставляем фичи и держим качество.' },
    { title: 'Прозрачность', desc: 'Договорённости фиксируем, прогресс — видимый.' },
    { title: 'Ответственность', desc: 'Владеем задачей от начала до конца.' },
    { title: 'Рост', desc: 'Учимся, делимся знаниями, улучшаем DX.' },
  ];
  return (
    <>
      <section className="section" aria-labelledby="values">
        <h2 id="values" className="section-title">
          Наши ценности
        </h2>
        <ul role="list" className="grid">
          {values.map((v) => (
            <li role="listitem" key={v.title}>
              <ValueCard title={v.title} desc={v.desc} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
