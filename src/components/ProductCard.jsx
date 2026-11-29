import { FaStar, FaHeart, FaShoppingCart } from "react-icons/fa";

function ProductCard({ product }) {
  return (
    <div className="border rounded-lg p-4 hover:shadow-lg transition-all hover:translate-y-1.5 ">
      <img
        src={product.image}
        alt={product.title}
        className="h-48 w-full object-contain"
      />
      <p>{product.category}</p>
      <h2 className="line-clamp-2">{product.title}</h2>
      <p className="flex items-center gap-1">
        <FaStar className="text-yellow-400" />
        {product.rating.rate} ({product.rating.count})
      </p>
      <p>${product.price}</p>
      {/* heart button and Add to Cart button here */}
    </div>
  );
}

export default ProductCard;
