import { Link } from "react-router-dom";
import { FaStar, FaHeart, FaShoppingCart } from "react-icons/fa";

function ProductCard({ product }) {
  return (
    // flex-col lets us push the buttons to the bottom of every card (see mt-auto below)
    <div className="border rounded-lg p-4 hover:shadow-lg transition flex flex-col">
      {/* Only the image and title are inside the Link, so clicking them opens the details page.
          The backticks and ${} put the product id into the address, e.g. /product/5 */}
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="h-48 w-full object-contain"
        />
        <h2 className="line-clamp-2">{product.title}</h2>
      </Link>

      <p>{product.category}</p>

      {/* Rating: one star icon, then the rating number and how many people rated */}
      <p className="flex items-center gap-1">
        <FaStar className="text-yellow-400" />
        {product.rating.rate} ({product.rating.count})
      </p>

      <p>${product.price}</p>

      {/* The buttons stay OUTSIDE the Link, so clicking them will not change the page.
          mt-auto pushes this row to the bottom of the card.
          They do nothing yet. We will connect them to Redux later */}
      <div className="flex items-center justify-between mt-auto pt-3">
        <button className="p-2 border rounded-full hover:bg-red-50">
          <FaHeart className="text-red-500" />
        </button>

        <button className="flex items-center gap-2 border rounded px-3 py-1 hover:bg-blue-500 hover:text-white transition">
          <FaShoppingCart />
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;