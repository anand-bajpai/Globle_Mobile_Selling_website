import { CheckCircle, ShieldCheck, FileText } from "lucide-react";

const TopBar = () => {
  return (
    <div className="hidden md:flex justify-between items-center bg-ink text-gray-300 text-xs px-6 py-2 tracking-wide">
      <div className="flex items-center gap-5">
        <span className="flex items-center gap-1.5">
          <CheckCircle size={13} className="text-trust" /> Get upto ₹5,000 extra on exchange
        </span>
        <span className="flex items-center gap-1.5">
          <ShieldCheck size={13} className="text-trust" /> 6 Months Warranty
        </span>
        <span className="flex items-center gap-1.5">
          <FileText size={13} className="text-trust" /> GST Invoice Available
        </span>
      </div>
      <div className="flex items-center gap-5">
        <a href="#" className="hover:text-white transition-colors">Support</a>
        <a href="#" className="hover:text-white transition-colors">Store Locator</a>
      </div>
    </div>
  );
};

export default TopBar;
