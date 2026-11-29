import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";

function Home() {
  // State 1: stores the list of products (empty at the start, because no data has arrived yet)
  const [products, setProduct] = useState([]);

  // State 2: a true/false switch. "true" means data is still being fetched
  const [loading, setLoading] = useState(true);

  // State 3: stores an error message. "null" means there is no error right now
  const [error, setError] = useState(null);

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

  // If both checks pass, the data is ready, so show the products
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-4">
    {
        products.map((item)=>(
            <ProductCard key={item.id} product={item} />

        ))}
      
    </div>
  );
}

export default Home;