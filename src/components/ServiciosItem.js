export default function ServiciosItem({ title, subtitle, imagen }) {
  return (
    <div className="servicios">
      <h1>{title}</h1>
      <h2>{subtitle}</h2>
      <img src={imagen} alt={title} />
      <hr />
    </div>
  );
}
