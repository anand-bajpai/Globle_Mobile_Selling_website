import { Link } from "react-router-dom";
import { Smartphone, RefreshCw, IndianRupee, Wrench } from "lucide-react";

const categories = [
  { name: "New Mobiles", icon: Smartphone, link: "/products?category=New%20Mobiles" },
  { name: "Refurbished Mobiles", icon: RefreshCw, link: "/products?category=Refurbished%20Mobiles" },
  { name: "Sell Mobile", icon: IndianRupee, link: "/sell" },
  { name: "Repair Mobile", icon: Wrench, link: "/repair" },
];

const CategoryList = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6">
      <div className="bg-white rounded-3xl shadow-lift border border-line p-5">
        <div className="flex justify-between items-center mb-4">
          <h2 className="section-title">Shop By Category</h2>
          <Link to="/products" className="link-view-all">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={cat.link}
              className="flex flex-col items-center justify-center gap-2 py-5 min-h-[44px] rounded-2xl bg-surface border border-line hover:border-brand-orange hover:bg-brand-orangeLight transition-all duration-300 ease-premium hover:-translate-y-1 group"
            >
              <span className="w-11 h-11 rounded-xl bg-white shadow-soft flex items-center justify-center group-hover:bg-brand-orange transition-colors duration-300">
                <cat.icon size={22} className="text-brand-orange group-hover:text-white transition-colors duration-300" />
              </span>
              <span className="text-xs font-semibold text-ink text-center px-1">{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryList;
