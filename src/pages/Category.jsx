import { useParams } from "react-router-dom";
import { getCategory } from "../data/catalog.js";
import { CatalogView } from "./Catalog.jsx";
import NotFound from "./NotFound.jsx";

export default function Category() {
  const { cat } = useParams();
  const category = getCategory(cat);
  if (!category) return <NotFound />;
  // key: al cambiar de categoría se limpian la búsqueda y los filtros
  return <CatalogView key={category.slug} category={category} />;
}
