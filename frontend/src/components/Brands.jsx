import { Link } from "react-router-dom";

const brands = ["Apple", "Samsung", "OnePlus", "Xiaomi", "realme", "vivo", "OPPO", "motorola", "Nothing", "Google"];

const Brands = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 mt-12">
      <div className="flex justify-between items-center mb-4">
        <h2 className="section-title">Top Brands</h2>
        <Link to="/products" className="link-view-all">
          View All Brands →
        </Link>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-10 gap-3">
        {brands.map((brand) => (
          <Link
            key={brand}
            to={`/products?brand=${encodeURIComponent(brand)}`}
            className="card flex items-center justify-center py-6 text-sm font-semibold text-gray-700 hover:text-brand-orange"
          >
            {brand}
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Brands;
