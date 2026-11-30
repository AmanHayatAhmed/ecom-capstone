import { useParams } from "react-router-dom";

function ProductDetails() {
  // useParams reads the changing parts of the URL.
  // For the address /product/5, the value of id is "5".
  // Note: id is always a string (text), not a number
  const { id } = useParams();

  return <h1 className="p-4 text-2xl">Product ID: {id}</h1>;
}

export default ProductDetails;