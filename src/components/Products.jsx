import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { getProducts } from "../api/products.api";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const data = await getProducts();
        setProducts(data.products);
        console.log(data.products);
      } catch (error) {
        console.error("Error fetching products:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-10 text-gray-600">Loading products...</div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center mt-10 text-gray-500">
        No products available
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-6">All Products</h2>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <div
            key={product._id}
            className="border rounded-lg p-4 shadow hover:shadow-lg transition relative flex flex-col justify-between"
          >
            {/* Rating Badge */}
            <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-semibold">
              ⭐ {product.rating}
            </div>

            {/* Product Image */}
            <img
              src={product.image}
              alt={product.title}
              className="h-40 w-full object-contain mb-4"
            />

            <div className="flex-1 flex flex-col">
              <h3 className="font-semibold text-lg mb-1">{product.title}</h3>
              <p className="text-gray-700 text-sm mb-2 line-clamp-2">
                {product.description}
              </p>
              <p className="text-gray-800 font-bold text-lg mb-2">
                ₹{product.price}
              </p>
            </div>

            <button
              onClick={() => addToCart(product)}
              className="mt-2 bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
