import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container-page space-y-4 py-24">
      <h1 className="text-5xl font-extrabold">No encontramos esta página</h1>
      <p className="text-lg text-steel">Puede que el producto ya no esté en el catálogo.</p>
      <Link to="/productos" className="inline-block font-bold text-brand">Ver el catálogo</Link>
    </section>
  );
}
