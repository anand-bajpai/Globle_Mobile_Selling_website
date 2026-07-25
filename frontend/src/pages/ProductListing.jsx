import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios.js";
import ProductCard from "../components/ProductCard.jsx";

const categories = ["New Mobiles", "Refurbished Mobiles"];

const brands = ["Apple", "Samsung", "OnePlus", "Xiaomi", "realme", "Google", "vivo", "OPPO", "motorola", "Nothing"];

const ProductListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState({ products: [], page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);

  const keyword = searchParams.get("keyword") || "";
  const category = searchParams.get("category") || "";
  const brand = searchParams.get("brand") || "";
  const sort = searchParams.get("sort") || "";
  const page = searchParams.get("page") || "1";

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (keyword) params.set("keyword", keyword);
        if (category) params.set("category", category);
        if (brand) params.set("brand", brand);
        if (sort) params.set("sort", sort);
        params.set("page", page);
        params.set("limit", "12");

        const { data } = await api.get(`/products?${params.toString()}`);
        setData(data);
      } catch (error) {
        console.error("Failed to load products", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [keyword, category, brand, sort, page]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    next.set("page", "1");
    setSearchParams(next);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 grid md:grid-cols-4 gap-6">
      {/* filters */}
      <aside className="md:col-span-1 space-y-6">
        <div className="card p-4">
          <h3 className="font-semibold text-sm mb-3">Category</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <button
                onClick={() => updateParam("category", "")}
                className={`block w-full text-left py-2 min-h-[44px] flex items-center hover:text-brand-orange ${!category ? "text-brand-orange font-semibold" : "text-gray-600"}`}
              >
                All
              </button>
            </li>
            {categories.map((c) => (
              <li key={c}>
                <button
                  onClick={() => updateParam("category", c)}
                  className={`block w-full text-left py-2 min-h-[44px] flex items-center hover:text-brand-orange ${category === c ? "text-brand-orange font-semibold" : "text-gray-600"}`}
                >
                  {c}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="card p-4">
          <h3 className="font-semibold text-sm mb-3">Brand</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <button
                onClick={() => updateParam("brand", "")}
                className={`block w-full text-left py-2 min-h-[44px] flex items-center hover:text-brand-orange ${!brand ? "text-brand-orange font-semibold" : "text-gray-600"}`}
              >
                All
              </button>
            </li>
            {brands.map((b) => (
              <li key={b}>
                <button
                  onClick={() => updateParam("brand", b)}
                  className={`block w-full text-left py-2 min-h-[44px] flex items-center hover:text-brand-orange ${brand === b ? "text-brand-orange font-semibold" : "text-gray-600"}`}
                >
                  {b}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* results */}
      <div className="md:col-span-3">
        <div className="flex justify-between items-center mb-4">
          <p className="text-sm text-gray-500">
            {loading ? "Loading..." : `${data.total} results ${keyword ? `for "${keyword}"` : ""}`}
          </p>
          <select
            value={sort}
            onChange={(e) => updateParam("sort", e.target.value)}
            className="border rounded-lg text-sm px-3 py-2"
          >
            <option value="">Sort: Relevance</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Rating</option>
          </select>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="card h-72 animate-pulse bg-gray-100" />
            ))}
          </div>
        ) : data.products.length === 0 ? (
          <div className="card p-10 text-center text-gray-500">
            No products found. Try a different search or filter.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {data.products.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>

            {data.pages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                {Array.from({ length: data.pages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => updateParam("page", String(i + 1))}
                    className={`w-11 h-11 rounded-lg text-sm font-medium ${
                      Number(page) === i + 1
                        ? "bg-brand-orange text-white"
                        : "bg-white border text-gray-600"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ProductListing;
