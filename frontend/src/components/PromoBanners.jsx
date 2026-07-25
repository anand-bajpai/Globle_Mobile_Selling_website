import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, RotateCcw, Lock, FileText } from "lucide-react";

const banners = [
  {
    bg: "bg-gradient-to-br from-cyan-50 to-blue-50",
    accent: "text-blue-600",
    title: "Sell Your Old Phone",
    lines: ["Get instant quote", "Upto ₹50,000 extra"],
    cta: "Sell Now",
    link: "/sell",
  },
  {
    bg: "bg-gradient-to-br from-orange-50 to-amber-50",
    accent: "text-brand-orange",
    title: "Repair Your Phone",
    lines: ["Starting at ₹299", "Doorstep pick & drop"],
    cta: "Book Repair",
    link: "/repair",
  },
  {
    bg: "bg-gradient-to-br from-indigo-50 to-violet-50",
    accent: "text-indigo-600",
    title: "No Cost EMI",
    lines: ["On credit cards", "Upto 12 months"],
    cta: "Shop Now",
    link: "/products",
  },
];

const trustItems = [
  { icon: ShieldCheck, title: "100% Original Products", subtitle: "Sourced from trusted sellers" },
  { icon: RotateCcw, title: "Easy 7 Days Return", subtitle: "No questions asked" },
  { icon: Lock, title: "Secure Payments", subtitle: "100% secure checkout" },
  { icon: FileText, title: "GST Invoice", subtitle: "For every order" },
];

const PromoBanners = () => {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 md:px-6 mt-12 grid md:grid-cols-3 gap-4">
        {banners.map((b) => (
          <div
            key={b.title}
            className={`rounded-2xl p-6 flex flex-col justify-between border border-line/60 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300 ease-premium ${b.bg}`}
          >
            <div>
              <h3 className="font-display font-bold text-ink mb-2">{b.title}</h3>
              {b.lines.map((l) => (
                <p key={l} className="text-sm text-gray-600">{l}</p>
              ))}
            </div>
            <Link
              to={b.link}
              className={`inline-flex items-center gap-1 text-sm font-semibold ${b.accent} mt-4 hover:gap-2 transition-all`}
            >
              {b.cta} <ArrowRight size={16} />
            </Link>
          </div>
        ))}
      </section>

      {/* Signature: certified quality ticket strip */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 mt-8">
        <div className="relative rounded-2xl bg-ink text-white overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: "linear-gradient(to right, #fff 1px, transparent 1px)",
              backgroundSize: "56px 100%",
            }}
          />
          <div className="relative grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 divide-white/10">
            {trustItems.map((t, i) => (
              <div
                key={t.title}
                className={`flex items-center gap-3 p-4 md:p-5 ${
                  i > 0 ? "md:border-l md:border-dashed md:border-white/20" : ""
                }`}
              >
                <span className="w-10 h-10 rounded-full bg-trust/15 flex items-center justify-center shrink-0">
                  <t.icon size={19} className="text-trust" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white truncate">{t.title}</div>
                  <div className="text-[11px] text-gray-400 truncate">{t.subtitle}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default PromoBanners;
