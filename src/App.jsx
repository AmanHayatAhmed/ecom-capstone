import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";
import ProductDetails from "./pages/ProductDetails";
import Footer from "./components/Footer";

function App() {
  return (
    // A fragment <>...</> is used because we return two siblings: <nav> and <Routes>
    <>
      {/* Temporary navigation bar. We will replace it with the real Header later.
          Link works like <a>, but it does NOT reload the page */}
      <nav className="flex border-b gap-4 p-4">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/wishlist">Wishlist</Link>
        <Link to="/login">Login</Link>
      </nav>

      {/* Routes is the list of addresses. Only the Route that matches the URL is shown */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/login" element={<Login />} />

        {/* ":id" is a changing part of the URL.
            /product/1, /product/7 and /product/20 all open this same page */}
        <Route path="/product/:id" element={<ProductDetails />} />

        {/* "*" means any other address, so wrong URLs show a 404 message */}
        <Route path="*" element={<p className="p-4">404: Page not found</p>} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;