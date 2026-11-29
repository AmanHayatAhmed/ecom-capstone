import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";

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

  // The "sieve": decide which products should be visible right now.
  // - If "all" is selected, keep the full list.
  // - Otherwise, keep only the products whose category matches the selected button.
  // This line is placed after the two checks above, because while loading the list is still empty.
  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((item) => item.category === selectedCategory);

  // If both checks pass, the data is ready, so show the buttons and the products
  return (
    // One parent <div> is needed, because a component can return only one parent element
    <div>
      {/* Row of category buttons */}
      <div className="flex flex-wrap gap-2 px-4 py-4">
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

      {/* Grid of product cards: 1 column on mobile, 2 on tablet, 4 on laptop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-4">
        {/* We loop over filteredProducts (not products), so only the chosen category is shown */}
        {filteredProducts.map((item) => (
          // "item" is one product. Use its id as the key, and send the whole product to the card
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}

export default Home;