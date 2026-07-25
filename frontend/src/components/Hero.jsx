import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ArrowRight, ShieldCheck, Clock, CreditCard, BadgePercent } from "lucide-react";
import { Link } from "react-router-dom";

const slides = [
  {
    tag: "NEW LAUNCH",
    title: "iPhone 17 Pro Max",
    subtitle: "Titanium. So strong. So light. So Pro.",
    price: "From ₹1,49,900*",
    link: "/products?keyword=iPhone%2017%20Pro%20Max",
    type: "model",
    src: "/models/iphone-17-pro-max-silver.glb",
  },
  {
    tag: "TOP DEAL",
    title: "Samsung Galaxy S25 Ultra",
    subtitle: "Epic nights need epic cameras.",
    price: "From ₹1,29,999*",
    link: "/products?keyword=Samsung%20Galaxy%20S25%20Ultra",
    type: "model",
    src: "/models/samsung-galaxy-s25-ultra.glb",
  },
  {
    tag: "BEST VALUE",
    title: "OnePlus 11R 5G",
    subtitle: "Speed in every sense of the word.",
    price: "From ₹39,999*",
    link: "/products?keyword=OnePlus%2011R",
    type: "image",
    src: "/images/oneplus-11r.jpg",
  },
];

const Hero = () => {
  const [active, setActive] = useState(0);
  const slide = slides[active];

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  const next = () => setActive((active + 1) % slides.length);
  const prev = () => setActive((active - 1 + slides.length) % slides.length);

  return (
    <section className="bg-ink w-full overflow-hidden relative pb-24 md:pb-28">
      {/* signature ambient glow + grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "42px 42px",
        }}
      />
      <div className="pointer-events-none absolute -top-32 right-0 w-[32rem] h-[32rem] rounded-full bg-brand-orange/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-trust/10 blur-[100px]" />

      <div className="relative">
        <div className="grid md:grid-cols-2 items-center">
          <div key={active} className="px-8 md:px-12 py-10 md:py-16 text-white relative z-10 animate-fade-up">
            <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 backdrop-blur-sm text-brand-orange text-xs font-bold px-3 py-1 rounded-full mb-4 tracking-wide">
              {slide.tag}
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-extrabold mb-2 tracking-tight">{slide.title}</h1>
            <p className="text-gray-400 mb-5 text-base">{slide.subtitle}</p>
            <p className="font-display text-2xl md:text-3xl font-bold mb-6">{slide.price}</p>
            <Link
              to={slide.link}
              className="inline-flex items-center gap-2 bg-white text-ink font-semibold px-6 py-3.5 rounded-xl hover:bg-brand-orange hover:text-white transition-all duration-300 ease-premium shadow-lift hover:-translate-y-0.5 group"
            >
              Shop Now <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <div className="flex flex-wrap gap-x-5 gap-y-2 mt-8 text-xs text-gray-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-trust" /> 100% Original
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} className="text-trust" /> 1 Year Warranty
              </span>
              <span className="flex items-center gap-1.5">
                <CreditCard size={14} className="text-trust" /> Easy EMI
              </span>
              <span className="flex items-center gap-1.5">
                <BadgePercent size={14} className="text-trust" /> No Cost EMI
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center justify-center h-full py-10 pr-10 relative z-10">
            <div className="w-full max-w-sm aspect-square rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm">
              {slide.type === "model" ? (
                <model-viewer
                  key={slide.src}
                  src={slide.src}
                  alt={slide.title}
                  camera-controls="true"
                  auto-rotate="true"
                  auto-rotate-delay="0"
                  rotation-per-second="20deg"
                  interaction-prompt="none"
                  exposure="1"
                  shadow-intensity="1"
                  style={{ width: "100%", height: "100%", backgroundColor: "transparent" }}
                />
              ) : (
                <img
                  src={slide.src}
                  alt={slide.title}
                  className="w-full h-full object-contain"
                />
              )}
            </div>
          </div>
        </div>

        <button
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/10 text-white rounded-full p-2 transition-colors z-20"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={next}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/10 text-white rounded-full p-2 transition-colors z-20"
        >
          <ChevronRight size={20} />
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? "w-6 bg-brand-orange" : "w-1.5 bg-white/40 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
