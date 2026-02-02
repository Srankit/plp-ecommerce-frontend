import { useEffect, useState } from "react";
import { PencilIcon, TrashIcon, PlusIcon } from "@heroicons/react/24/outline";
import {
  deleteProduct,
  updateProduct,
  createProduct,
  getProducts,
} from "../api/products.api";

const emptyProduct = {
  productId: "",
  title: "",
  price: "",
  description: "",
  category: "",
  rating: "",
  image: "",
};

const ProductListing = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // 🔥 DELETE CONFIRM STATE
  const [deleteId, setDeleteId] = useState(null);

  /* ---------------- FETCH ---------------- */
  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data.products || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  /* ---------------- ADD ---------------- */
  const handleAddOpen = () => {
    setSelectedProduct(emptyProduct);
    setIsEditMode(false);
    setIsModalOpen(true);
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();

    const payload = {
      productId: Number(selectedProduct.productId),
      title: selectedProduct.title.trim(),
      description: selectedProduct.description.trim(),
      category: selectedProduct.category.trim(),
      image: selectedProduct.image.trim(),
      price: Number(selectedProduct.price),
      rating: Number(selectedProduct.rating),
    };

    try {
      const data = await createProduct(payload);
      setProducts((prev) => [data.product, ...prev]);
      setIsModalOpen(false);
      setSelectedProduct(null);
    } catch (err) {
      console.error("CREATE ERROR 👉", err.response?.data);
    }
  };

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setIsEditMode(true);
    setIsModalOpen(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    const payload = {
      productId: Number(selectedProduct.productId),
      title: selectedProduct.title,
      description: selectedProduct.description,
      category: selectedProduct.category,
      image: selectedProduct.image,
      price: Number(selectedProduct.price),
      rating: Number(selectedProduct.rating),
    };

    try {
      const data = await updateProduct(selectedProduct._id, payload);
      setProducts((prev) =>
        prev.map((p) =>
          p._id === data.updatedProduct._id ? data.updatedProduct : p,
        ),
      );
      setIsModalOpen(false);
      setSelectedProduct(null);
    } catch (err) {
      console.error("UPDATE ERROR 👉", err.response?.data);
    }
  };

  const confirmDelete = async () => {
    try {
      await deleteProduct(deleteId);
      setProducts((prev) => prev.filter((p) => p._id !== deleteId));
      setDeleteId(null);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return <p className="text-center mt-10">Loading products...</p>;
  }

  return (
    <>
      <div className="p-6 flex justify-end">
        <button
          onClick={handleAddOpen}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded"
        >
          <PlusIcon className="h-5 w-5" />
          Add Product
        </button>
      </div>

      <div className="p-6 overflow-x-auto">
        <table className="min-w-full bg-white border">
          <thead className="bg-gray-100">
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Price</th>
              <th>Rating</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p._id} className="border-t">
                <td>
                  <img src={p.image} alt={p.title} className="h-12" />
                </td>
                <td>{p.title}</td>
                <td>₹{p.price}</td>
                <td>⭐ {p.rating}</td>
                <td>{p.description}</td>
                <td className="flex gap-2">
                  <button onClick={() => handleEdit(p)}>
                    <PencilIcon className="h-4 w-4" />
                  </button>
                  <button onClick={() => setDeleteId(p._id)}>
                    <TrashIcon className="h-4 w-4 text-red-600" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded w-full max-w-lg">
            <h2 className="text-lg mb-4">
              {isEditMode ? "Edit Product" : "Add Product"}
            </h2>

            <form
              onSubmit={isEditMode ? handleUpdate : handleAddProduct}
              className="space-y-3"
            >
              <input
                type="number"
                placeholder="Product ID"
                value={selectedProduct.productId}
                onChange={(e) =>
                  setSelectedProduct({
                    ...selectedProduct,
                    productId: e.target.value,
                  })
                }
                required
              />

              <input
                placeholder="Title"
                value={selectedProduct.title}
                onChange={(e) =>
                  setSelectedProduct({
                    ...selectedProduct,
                    title: e.target.value,
                  })
                }
                required
              />

              <input
                type="number"
                placeholder="Price"
                value={selectedProduct.price}
                onChange={(e) =>
                  setSelectedProduct({
                    ...selectedProduct,
                    price: e.target.value,
                  })
                }
                required
              />

              <input
                placeholder="Category"
                value={selectedProduct.category}
                onChange={(e) =>
                  setSelectedProduct({
                    ...selectedProduct,
                    category: e.target.value,
                  })
                }
                required
              />

              <input
                type="number"
                step="0.1"
                min="0"
                max="5"
                placeholder="Rating"
                value={selectedProduct.rating}
                onChange={(e) =>
                  setSelectedProduct({
                    ...selectedProduct,
                    rating: e.target.value,
                  })
                }
                required
              />

              <input
                placeholder="Image URL"
                value={selectedProduct.image}
                onChange={(e) =>
                  setSelectedProduct({
                    ...selectedProduct,
                    image: e.target.value,
                  })
                }
                required
              />

              <textarea
                placeholder="Description"
                value={selectedProduct.description}
                onChange={(e) =>
                  setSelectedProduct({
                    ...selectedProduct,
                    description: e.target.value,
                  })
                }
                required
              />

              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button className="bg-blue-600 text-white px-4 py-1">
                  {isEditMode ? "Update" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteId && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded w-80 text-center">
            <h3 className="text-lg font-semibold mb-4">Delete this product?</h3>
            <p className="text-gray-600 mb-6">This action cannot be undone.</p>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => setDeleteId(null)}
                className="px-4 py-1 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-1 bg-red-600 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductListing;
