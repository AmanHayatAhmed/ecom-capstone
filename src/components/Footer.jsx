import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-12">
      {/* 4 columns on laptop, 1 column on mobile */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 p-8">
        {/* Column 1: brief about the company */}
        <div>
          <h3 className="text-white text-xl font-bold mb-2">ShopNest</h3>
          <p className="text-sm">
            Your one-stop store for electronics, jewelery and fashion at fair prices.
          </p>
        </div>

        {/* Column 2: quick links (Link does not reload the page) */}
        <div>
          <h3 className="text-white font-semibold mb-2">Quick Links</h3>
          <ul className="space-y-1 text-sm">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/wishlist">Wishlist</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </div>

        {/* Column 3: contact details */}
        <div>
          <h3 className="text-white font-semibold mb-2">Contact</h3>
          <p className="text-sm">Phone: +91 00000 00000</p>
          <p className="text-sm">Email: support@shopnest.com</p>
        </div>

        {/* Column 4: newsletter. The form does nothing yet, it is only UI */}
        <div>
          <h3 className="text-white font-semibold mb-2">Newsletter</h3>
          <div className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="px-3 py-1 rounded-l w-full text-black"
            />
            <button className="bg-blue-600 text-white px-3 rounded-r">Subscribe</button>
          </div>
        </div>
      </div>

      <p className="text-center text-xs py-3 border-t border-gray-700">
        © 2026 ShopNest. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;