import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios.js";
import Hero from "../components/Hero.jsx";
import QuickLinks from "../components/QuickLinks.jsx";
import CategoryList from "../components/CategoryList.jsx";
import ProductCard from "../components/ProductCard.jsx";
import PromoBanners from "../components/PromoBanners.jsx";
import Brands from "../components/Brands.jsx";

const Home = () => {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const { data } = await api.get("/products?featured=true&limit=6");
        setDeals(data.products);
      } catch (error) {
        console.error("Failed to load deals", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDeals();
  }, []);

  return (
    <div className="pb-10">
      <Hero />
      <div className="relative z-20 -mt-24 md:-mt-28">
        <CategoryList />
      </div>
      <QuickLinks />

      <section className="max-w-7xl mx-auto px-4 md:px-6 mt-12">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="section-title">Top Deals on Smartphones</h2>
            <p className="text-xs text-gray-500 mt-0.5">Handpicked offers, refreshed daily</p>
          </div>
          <Link to="/products" className="link-view-all">
            View All →
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="card skeleton h-72" />
            ))}
          </div>
        ) : deals.length === 0 ? (
          <p className="text-sm text-gray-500">
            No deals yet — run <code>npm run seed</code> in the backend to load sample products.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {deals.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </section>

      <PromoBanners />
      <Brands />
    </div>
  );
};

export default Home;
