import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  Scale,
  Heart,
  ShoppingCart,
  User,
  Menu,
  X,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const categories = [
  { label: "New Mobiles", link: "/products?category=New%20Mobiles" },
  { label: "Refurbished Mobiles", link: "/products?category=Refurbished%20Mobiles" },
  { label: "Sell Mobile", link: "/sell" },
  { label: "Repair Mobile", link: "/repair" },
  { label: "Brands", link: "/products" },
  { label: "Offers", link: "/products?sort=price_asc" },
];

const Navbar = () => {
  const [keyword, setKeyword] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { itemsCount } = useCart();
  const { userInfo, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/products?keyword=${encodeURIComponent(keyword)}`);
    setMenuOpen(false);
  };

  return (
    <header
      className={`bg-white/90 backdrop-blur-md sticky top-0 z-40 border-b border-line transition-shadow duration-300 ${
        scrolled ? "shadow-card" : "shadow-none"
      }`}
    >
      {/* main row */}
      <div className="max-w-7xl mx-auto flex items-center gap-6 px-4 md:px-6 py-3">
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <span className="w-9 h-9 rounded-xl bg-ink flex items-center justify-center shrink-0 transition-transform duration-300 ease-premium group-hover:-rotate-6">
            <Smartphone size={18} className="text-brand-orange" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-extrabold text-ink tracking-tight">
              Global<span className="text-brand-orange">Phone</span>
            </span>
            <span className="text-[10px] text-gray-400 tracking-wide font-medium">
              Buy. Sell. Repair. Trust.
            </span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-2 text-xs text-gray-500 shrink-0 border-l border-line pl-4">
          <MapPin size={16} className="text-brand-orange" />
          <div className="leading-tight">
            <div className="text-gray-400">Deliver to</div>
            <div className="font-semibold text-ink">Delhi 110001</div>
          </div>
        </div>

        <form onSubmit={handleSearch} className="flex-1 hidden sm:flex">
          <div className="flex w-full border border-line rounded-xl overflow-hidden bg-surface focus-within:border-brand-orange focus-within:bg-white focus-within:ring-4 focus-within:ring-brand-orange/10 transition-all duration-200">
            <span className="flex items-center pl-3.5 text-gray-400">
              <Search size={18} />
            </span>
            <input
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              type="text"
              placeholder="Search for mobile phones, brands, models..."
              className="flex-1 px-3 py-2.5 outline-none text-sm bg-transparent placeholder:text-gray-400"
            />
            <button type="submit" className="btn-primary px-6 text-sm rounded-none">
              Search
            </button>
          </div>
        </form>

        <div className="hidden md:flex items-center gap-5 text-[11px] shrink-0 font-medium">
          <Link to="/compare" className="flex flex-col items-center gap-1 text-gray-500 hover:text-brand-orange transition-colors">
            <Scale size={20} />
            Compare
          </Link>
          <Link to="/wishlist" className="flex flex-col items-center gap-1 text-gray-500 hover:text-brand-orange transition-colors">
            <Heart size={20} />
            Wishlist
          </Link>
          <Link to="/cart" className="relative flex flex-col items-center gap-1 text-gray-500 hover:text-brand-orange transition-colors">
            <span className="relative">
              <ShoppingCart size={20} />
              {itemsCount > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-brand-orange text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center animate-fade-up">
                  {itemsCount}
                </span>
              )}
            </span>
            Cart
          </Link>

          {userInfo ? (
            <div className="relative group flex flex-col items-center gap-1 text-gray-500 hover:text-brand-orange cursor-pointer transition-colors">
              <User size={20} />
              <span className="max-w-[64px] truncate">{userInfo.name.split(" ")[0]}</span>
              <div className="absolute top-full right-0 pt-2 hidden group-hover:block">
                <div className="bg-white border border-line rounded-xl shadow-lift w-52 py-2 animate-fade-up">
                  <Link to="/orders" className="block px-4 py-2.5 text-gray-700 hover:bg-surface hover:text-brand-orange text-left text-sm font-medium">
                    My Orders
                  </Link>
                  <Link to="/sell/requests" className="block px-4 py-2.5 text-gray-700 hover:bg-surface hover:text-brand-orange text-left text-sm font-medium">
                    My Sell Requests
                  </Link>
                  <Link to="/repair/requests" className="block px-4 py-2.5 text-gray-700 hover:bg-surface hover:text-brand-orange text-left text-sm font-medium">
                    My Repair Bookings
                  </Link>
                  <div className="border-t border-line my-1" />
                  <button
                    onClick={logout}
                    className="block w-full px-4 py-2.5 text-left text-red-600 hover:bg-red-50 text-sm font-medium"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <Link to="/login" className="flex flex-col items-center gap-1 text-gray-500 hover:text-brand-orange transition-colors">
              <User size={20} />
              Login
            </Link>
          )}
        </div>

        <button
          className="md:hidden ml-auto min-w-[44px] min-h-[44px] flex items-center justify-center shrink-0 text-ink rounded-lg hover:bg-surface transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* trust strip + category row */}
      <div className="hidden md:block border-t border-line bg-surface/60">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-1 overflow-x-auto">
            <Link
              to="/products"
              className="flex items-center gap-2 bg-ink text-white text-sm font-semibold px-4 py-2.5 shrink-0"
            >
              <Menu size={16} /> All Categories
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.label}
                to={cat.link}
                className="relative text-sm text-gray-600 hover:text-brand-orange px-3 py-2.5 whitespace-nowrap shrink-0 font-medium transition-colors after:absolute after:left-3 after:right-3 after:-bottom-px after:h-0.5 after:bg-brand-orange after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
              >
                {cat.label}
              </Link>
            ))}
          </div>
          <span className="flex items-center gap-1.5 text-[11px] text-trust font-semibold shrink-0 pl-4">
            <ShieldCheck size={14} /> 100% Certified Devices
          </span>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-line bg-white px-4 py-3 space-y-3 max-h-[80vh] overflow-y-auto animate-fade-up">
          <form onSubmit={handleSearch} className="flex border border-line rounded-xl overflow-hidden bg-surface">
            <input
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search mobiles..."
              className="flex-1 px-3 py-2 text-sm outline-none min-w-0 bg-transparent"
            />
            <button className="btn-primary px-4 min-w-[44px] min-h-[44px] text-sm rounded-none">
              <Search size={16} />
            </button>
          </form>

          <nav className="flex flex-col divide-y divide-line border border-line rounded-xl overflow-hidden">
            {categories.map((cat) => (
              <Link
                key={cat.label}
                to={cat.link}
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 min-h-[44px] flex items-center text-sm text-gray-700 hover:bg-surface hover:text-brand-orange font-medium"
              >
                {cat.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap gap-3 text-sm pt-1 text-gray-700 font-medium">
            <Link
              to="/cart"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 min-h-[44px] px-2"
            >
              <ShoppingCart size={18} /> Cart ({itemsCount})
            </Link>
            {userInfo ? (
              <>
                <Link
                  to="/orders"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center min-h-[44px] px-2"
                >
                  My Orders
                </Link>
                <Link
                  to="/sell/requests"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center min-h-[44px] px-2"
                >
                  My Sell Requests
                </Link>
                <Link
                  to="/repair/requests"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center min-h-[44px] px-2"
                >
                  My Repair Bookings
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setMenuOpen(false);
                  }}
                  className="flex items-center min-h-[44px] px-2 text-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="flex items-center min-h-[44px] px-2"
              >
                Login / Register
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
