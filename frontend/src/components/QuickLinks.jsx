import { Link } from "react-router-dom";
import { Smartphone, Wrench, ShieldCheck, Sparkles, ArrowUpRight } from "lucide-react";

const items = [
  {
    icon: Smartphone,
    iconBg: "bg-orange-50 text-brand-orange",
    title: "Sell Old Phone",
    subtitle: "Get instant quote, extra bonus",
    link: "/sell",
  },
  {
    icon: Wrench,
    iconBg: "bg-blue-50 text-blue-600",
    title: "Repair Phone",
    subtitle: "Genuine parts, doorstep service",
    link: "/repair",
  },
  {
    icon: ShieldCheck,
    iconBg: "bg-emerald-50 text-trust",
    title: "Buy Refurbished",
    subtitle: "Certified quality, best price",
    link: "/products?category=Refurbished%20Mobiles",
  },
  {
    icon: Sparkles,
    iconBg: "bg-purple-50 text-purple-600",
    title: "New Mobiles",
    subtitle: "Latest launches, great offers",
    link: "/products?category=New%20Mobiles",
  },
];

const QuickLinks = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
      {items.map((item) => (
        <Link
          key={item.title}
          to={item.link}
          className="card group relative flex items-center gap-3 p-4 min-h-[44px] overflow-hidden"
        >
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${item.iconBg} transition-transform duration-300 ease-premium group-hover:scale-110`}>
            <item.icon size={22} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-ink text-sm">{item.title}</div>
            <div className="text-xs text-gray-500 truncate">{item.subtitle}</div>
          </div>
          <ArrowUpRight
            size={16}
            className="text-gray-300 group-hover:text-brand-orange shrink-0 transition-all duration-300 ease-premium group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      ))}
    </section>
  );
};

export default QuickLinks;
