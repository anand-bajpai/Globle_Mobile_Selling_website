import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import TopBar from "./components/TopBar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import ProductListing from "./pages/ProductListing.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import Cart from "./pages/Cart.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Checkout from "./pages/Checkout.jsx";
import Orders from "./pages/Orders.jsx";
import OrderDetail from "./pages/OrderDetail.jsx";
import SellMobile from "./pages/SellMobile.jsx";
import SellRequests from "./pages/SellRequests.jsx";
import SellRequestDetail from "./pages/SellRequestDetail.jsx";
import RepairMobile from "./pages/RepairMobile.jsx";
import RepairRequests from "./pages/RepairRequests.jsx";
import RepairRequestDetail from "./pages/RepairRequestDetail.jsx";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <TopBar />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductListing />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/orders/:id" element={<OrderDetail />} />
          <Route path="/sell" element={<SellMobile />} />
          <Route path="/sell/requests" element={<SellRequests />} />
          <Route path="/sell/requests/:id" element={<SellRequestDetail />} />
          <Route path="/repair" element={<RepairMobile />} />
          <Route path="/repair/requests" element={<RepairRequests />} />
          <Route path="/repair/requests/:id" element={<RepairRequestDetail />} />
          <Route
            path="*"
            element={
              <div className="max-w-3xl mx-auto px-6 py-24 text-center">
                <h1 className="text-3xl font-bold text-gray-800">404</h1>
                <p className="text-gray-500 mt-2">Page not found.</p>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
