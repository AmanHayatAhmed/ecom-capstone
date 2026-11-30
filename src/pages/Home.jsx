import { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import ProductCard from "../components/ProductCard";
import { Route, Routes, Link } from "react-router-dom";

// The list of category buttons we want to show.
// "all" is our own special value (it is not from the API), it means "show every product".
// The other four names must match the API's category spelling exactly (even "jewelery").
const categories = [
  "all",
  "electronics",
  "jewelery",
  "men's clothing",
  "women's clothing",
];

function Home() {
  // State 1: stores the list of products (empty at the start, because no data has arrived yet)
  const [products, setProduct] = useState([]);

  // State 2: a true/false switch. "true" means data is still being fetched
  const [loading, setLoading] = useState(true);

  // State 3: stores an error message. "null" means there is no error right now
  const [error, setError] = useState(null);

  // State 4: remembers which category button the user clicked. At the start, show "all"
  const [selectedCategory, setSelectedCategory] = useState("all");

  // State 5: a true/false switch for the search bar. "false" means only the icon is visible
  const [showSearch, setShowSearch] = useState(false);

  // State 6: remembers what the user has typed in the search bar. "" means nothing typed yet
  const [searchText, setSearchText] = useState("");

  // IMPORTANT: all useState and useEffect lines must stay ABOVE the "if (loading)" check below.
  // React needs to run the same hooks in the same order every time.

  // useEffect runs AFTER the screen is drawn.
  // The empty [] means: run this only once, when the page opens for the first time
  useEffect(() => {
    fetch("https://fakestoreapi.com/products") // Send a request to the server to get the data

      .then((packet) => {
        // If the server replied with a problem (like 404), throw our own error.
        // "throw" sends it straight to .catch below
        if (!packet.ok) {
          throw new Error("Server error");
        }
        // Unpack the response into JSON so JavaScript can understand it
        return packet.json();
      })

      .then((data) => {
        // The data arrived successfully, so save it in the products state
        setProduct(data);
      })

      .catch(() => {
        // Something went wrong (no internet, wrong URL, server error), so save a message
        setError("Could not load products. Please try again.");
      })

      .finally(() => {
        // This runs in every case, success or failure.
        // Either way, the waiting is over, so turn the loading switch OFF
        setLoading(false);
      });
  }, []);

  // Check 1: still waiting for data? Show a message and stop here
  if (loading) {
    return <p>Loading...</p>;
  }

  // Check 2: did something go wrong? Show the error message and stop here
  if (error) {
    return <p>{error}</p>;
  }

  // ---------- FILTERING (two sieves, one after the other) ----------

  // Start with the full list of products
  let filteredProducts = products;

  // Sieve A (category): if the user picked anything other than "all",
  // keep only the products whose category matches the selected button
  if (selectedCategory !== "all") {
    filteredProducts = filteredProducts.filter(
      (item) => item.category === selectedCategory
    );
  }

  // Sieve B (search): from the list that is left, keep only the products
  // whose title contains the typed text.
  // We convert both to lowercase, so "RING", "Ring" and "ring" all match.
  // If searchText is empty (""), every title "includes" it, so nothing is removed.
  filteredProducts = filteredProducts.filter((item) =>
    item.title.toLowerCase().includes(searchText.toLowerCase())
  );

  // If both checks pass, the data is ready, so show the buttons, search and products
  return (
    // One parent <div> is needed, because a component can return only one parent element
    <div>
      {/* Top row: category buttons on the left, search icon and search bar on the right */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-4">
        {/* Row of category buttons */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              // "key" must be unique for each item in a list. Each category name is different, so we use it
              key={cat}
              // When clicked, save this button's category in state. React then redraws the screen
              onClick={() => setSelectedCategory(cat)}
              // The selected button gets a blue look, the others stay plain
              className={
                selectedCategory === cat
                  ? "border rounded-full px-4 py-1 capitalize bg-blue-600 text-white"
                  : "border rounded-full px-4 py-1 capitalize"
              }
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search area */}
        <div className="flex items-center gap-2">
          {/* The search bar is shown only when showSearch is true */}
          {showSearch && (
            <input
              type="text"
              placeholder="Search products..."
              // The box always shows what is stored in state
              value={searchText}
              // On every typed letter, save the full text of the box into state
              onChange={(e) => setSearchText(e.target.value)}
              // The cursor jumps into the box as soon as it appears
              autoFocus
              className="border rounded px-3 py-1"
            />
          )}

          {/* The search icon: each click flips the switch (true becomes false, false becomes true) */}
          <button
            onClick={() => setShowSearch(!showSearch)}
            className="border rounded-full p-2 hover:bg-gray-100"
          >
            <FaSearch />
          </button>
        </div>
      </div>

      {/* If nothing matches the category and search, tell the user instead of showing a blank page */}
      {filteredProducts.length === 0 && (
        <p className="px-4">No products found.</p>
      )}

      {/* Grid of product cards: 1 column on mobile, 2 on tablet, 4 on laptop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-4">
        {/* We loop over filteredProducts (not products), so only the matching products are shown */}
        {filteredProducts.map((item) => (
          // "item" is one product. Use its id as the key, and send the whole product to the card
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}

export default Home;