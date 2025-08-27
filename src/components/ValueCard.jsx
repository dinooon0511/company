export default function ValueCard({ title, desc }) {
  return (
    <>
      <div className="card">
        <h3 className="card__title">{title}</h3>
        <p className="card__desc">{desc}</p>
      </div>
    </>
  );
}
