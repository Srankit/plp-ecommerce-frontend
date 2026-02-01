import { useCart } from "../context/CartContext";
import { TrashIcon } from "@heroicons/react/24/outline";

const Cart = () => {
  const { cart, removeFromCart, totalAmount } = useCart();


  const cartItems = Object.values(cart);

  if (cartItems.length === 0) {
    return (
      <div className="p-6 text-center text-gray-500">
        🛒 Your cart is empty
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6">Shopping Cart</h2>

      <div className="space-y-4">
        {cartItems.map((item) => (
          <div
            key={item._id}
            className="flex items-center gap-4 bg-white p-4 rounded-lg shadow"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-20 w-20 object-contain"
            />

            <div className="flex-1">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-sm text-gray-500">
                ₹{item.price} × {item.quantity}
              </p>
            </div>

            <div className="font-semibold text-green-600">
              ₹{(item.price * item.quantity).toFixed(2)}
            </div>

            <button
              className="text-red-500"
              onClick={() => removeFromCart(item._id)}
            >
              <TrashIcon className="h-5 w-5" />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-between border-t pt-4">
        <span className="text-lg font-semibold">Total:</span>
        <span className="text-xl font-bold text-green-600">
          ₹{totalAmount.toFixed(2)}
        </span>
      </div>
    </div>
  );
};

export default Cart;
