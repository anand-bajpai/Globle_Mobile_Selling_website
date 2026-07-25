import { Facebook, Twitter, Instagram, Youtube, Phone, Mail, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const linkGroups = [
  {
    title: "Shop",
    links: ["New Mobiles", "Refurbished Mobiles", "Brands", "Offers"],
  },
  {
    title: "Sell",
    links: ["Sell Phone", "Sell Process", "Why Sell to Us", "Track Sell Request"],
  },
  {
    title: "Repair",
    links: ["Repair Services", "Repair Process", "Track Repair", "Repair Pricing"],
  },
  {
    title: "Help",
    links: ["Contact Us", "FAQ", "Shipping Policy", "Return Policy", "Cancellation Policy"],
  },
  {
    title: "Company",
    links: ["About Us", "Careers", "Store Locator", "Blogs", "Press"],
  },
];

const footerLinkPaths = {
  "New Mobiles": "/products?category=New%20Mobiles",
  "Refurbished Mobiles": "/products?category=Refurbished%20Mobiles",
  "Brands": "/products",
  "Offers": "/products?sort=price_asc",
  "Sell Phone": "/sell",
  "Track Sell Request": "/sell/requests",
  "Repair Services": "/repair",
  "Track Repair": "/repair/requests",
};

const Footer = () => {
  return (
    <footer className="bg-ink text-gray-400 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
        <div className="col-span-2">
          <div className="text-2xl font-extrabold text-white mb-1">
            Global<span className="text-brand-orange">Phone</span>
          </div>
          <p className="text-xs text-gray-500 mb-4">Buy. Sell. Repair. Trust.</p>
          <p className="text-sm text-gray-400 mb-4">
            Your one-stop destination to buy, sell and repair mobile phones.
          </p>
          <div className="flex gap-3 text-gray-400">
            <Facebook size={18} className="hover:text-brand-orange cursor-pointer transition-colors" />
            <Twitter size={18} className="hover:text-brand-orange cursor-pointer transition-colors" />
            <Instagram size={18} className="hover:text-brand-orange cursor-pointer transition-colors" />
            <Youtube size={18} className="hover:text-brand-orange cursor-pointer transition-colors" />
          </div>
        </div>

        {linkGroups.map((group) => (
          <div key={group.title}>
            <h4 className="text-white font-semibold mb-3">{group.title}</h4>
            <ul className="space-y-2 text-sm">
              {group.links.map((link) =>
                footerLinkPaths[link] ? (
                  <li key={link}>
                    <Link to={footerLinkPaths[link]} className="hover:text-brand-orange transition-colors">
                      {link}
                    </Link>
                  </li>
                ) : (
                  <li key={link}>
                    <a href="#" className="hover:text-brand-orange transition-colors">
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="text-white font-semibold mb-3">Contact Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Phone size={14} /> 1800-123-4567
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} /> support@globalphone.com
            </li>
            <li className="flex items-center gap-2">
              <Clock size={14} /> Mon - Sat (9AM - 9PM)
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 px-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 max-w-7xl mx-auto gap-2">
        <span>© {new Date().getFullYear()} GlobalPhone. All rights reserved.</span>
        <div className="flex gap-4">
          <Link to="#">Privacy Policy</Link>
          <Link to="#">Terms &amp; Conditions</Link>
          <Link to="#">Sitemap</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
