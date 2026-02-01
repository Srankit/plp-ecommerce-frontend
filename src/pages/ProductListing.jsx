import { useEffect, useState } from "react";
import { PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import { deleteProduct, updateProduct } from "../api/products.api";
const ProductListing = ({}) => {
  const [product, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [productData, setProductData] = useState({
    title: "",
    price: 0,
    description: "",
    category: "",
    rating: 0,
  });

  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/products");

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await response.json();
      setProducts(data.products || []);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  });

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const res = await updateProduct(selectedProduct._id, {
        ...selectedProduct,
      });

      const updated = res.data.updatedProduct;

      setProducts((prev) =>
        prev.map((p) => (p._id === updated._id ? updated : p)),
      );

      setIsModalOpen(false);
      setSelectedProduct(null);
    } catch (error) {
      console.error(error);
    }
  };

  const onDelete = async (id) => {
    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  if (loading) {
    return (
      <p className="text-center text-gray-500 mt-10">Loading products...</p>
    );
  }

  return (
    <>
      {/* TABLE */}
      <div className="p-6">
        <div className="overflow-x-auto rounded-lg shadow-lg border border-gray-200">
          <table className="min-w-full bg-white text-sm">
            <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 text-left">Image</th>
                <th className="px-4 py-3 text-left">Title</th>
                <th className="px-4 py-3 text-left">Price</th>
                <th className="px-4 py-3 text-left">Rating</th>
                <th className="px-4 py-3 text-left">Description</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {product.map((p, index) => (
                <tr
                  key={p._id}
                  className={`border-t ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-blue-50 transition`}
                >
                  <td className="px-4 py-3">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="h-12 w-12 object-contain rounded"
                    />
                  </td>

                  <td className="px-4 py-3 font-medium text-gray-800">
                    {p.title}
                  </td>

                  <td className="px-4 py-3 font-semibold text-green-600">
                    ₹{p.price}
                  </td>

                  <td className="px-4 py-3 text-yellow-500">⭐ {p.rating}</td>

                  <td className="px-4 py-3 text-gray-600 line-clamp-2 max-w-xs">
                    {p.description}
                  </td>

                  <td className="px-4 py-3 flex justify-center gap-3">
                    <button
                      onClick={() => handleEdit(p)}
                      className="flex items-center gap-1 px-3 py-1 text-blue-600 border border-blue-600 rounded-md hover:bg-blue-600 hover:text-white transition"
                    >
                      <PencilIcon className="h-4 w-4" />
                      Edit
                    </button>

                    <button
                      onClick={() => onDelete(p._id)}
                      className="flex items-center gap-1 px-3 py-1 text-red-600 border border-red-600 rounded-md hover:bg-red-600 hover:text-white transition"
                    >
                      <TrashIcon className="h-4 w-4" />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {product.length === 0 && (
            <p className="text-center text-gray-500 py-6">No products found</p>
          )}
        </div>
      </div>

      {isModalOpen && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-lg shadow-lg">
            <h2 className="text-lg font-semibold mb-4">Edit Product</h2>

            <form onSubmit={handleUpdate} className="space-y-4">
              <input
                type="text"
                value={selectedProduct.title}
                onChange={(e) =>
                  setSelectedProduct({
                    ...selectedProduct,
                    title: e.target.value,
                  })
                }
                className="w-full border px-3 py-2 rounded"
                placeholder="Title"
                required
              />

              {/* Price */}
              <input
                type="number"
                value={selectedProduct.price}
                onChange={(e) =>
                  setSelectedProduct({
                    ...selectedProduct,
                    price: e.target.value,
                  })
                }
                className="w-full border px-3 py-2 rounded"
                placeholder="Price"
                required
              />

              <input
                type="text"
                value={selectedProduct.category}
                onChange={(e) =>
                  setSelectedProduct({
                    ...selectedProduct,
                    category: e.target.value,
                  })
                }
                className="w-full border px-3 py-2 rounded"
                placeholder="Category"
                required
              />

              <input
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={selectedProduct.rating}
                onChange={(e) =>
                  setSelectedProduct({
                    ...selectedProduct,
                    rating: e.target.value,
                  })
                }
                className="w-full border px-3 py-2 rounded"
                placeholder="Rating (0 - 5)"
                required
              />

              <textarea
                value={selectedProduct.description}
                onChange={(e) =>
                  setSelectedProduct({
                    ...selectedProduct,
                    description: e.target.value,
                  })
                }
                className="w-full border px-3 py-2 rounded"
                placeholder="Description"
                rows={3}
                required
              />

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border rounded text-gray-600"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductListing;
