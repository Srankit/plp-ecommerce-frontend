import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 object-contain mb-3"
      />

      <h3 className="font-semibold text-gray-800">{product.title}</h3>
      <p className="text-sm text-gray-600 line-clamp-2">
        {product.description}
      </p>

      <div className="flex justify-between items-center mt-2">
        <span className="text-yellow-500">⭐ {product.rating}</span>
        <span className="font-bold">₹{product.price}</span>
      </div>

      <button
        onClick={() => addToCart(product)}
        className="mt-3 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
