import { Routes, Route } from "react-router-dom";
import PreviewBanner from "./components/PreviewBanner.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ScrollManager from "./components/ScrollManager.jsx";
import Home from "./pages/Home.jsx";
import Catalog from "./pages/Catalog.jsx";
import Category from "./pages/Category.jsx";
import Product from "./pages/Product.jsx";
import NotFound from "./pages/NotFound.jsx";
import Revisar from "./pages/Revisar.jsx";
import { preview } from "./data/site.js";

export default function App() {
  return (
    <>
      <ScrollManager />
      {/* Para quien navega con teclado: salta el menú y va directo al contenido */}
      <a href="#contenido" className="sr-only rounded-card bg-ink px-4 py-2 font-semibold text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50">
        Saltar al contenido
      </a>
      {preview && <PreviewBanner />}
      <Header />
      <main id="contenido" tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Catalog />} />
          <Route path="/productos/:cat" element={<Category />} />
          <Route path="/productos/:cat/:slug" element={<Product />} />
          {preview && <Route path="/revisar" element={<Revisar />} />}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
