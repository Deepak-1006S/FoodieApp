import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Cart = () => {
  const { cart, removeFromCart, total } = useContext(CartContext);
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (cart.length > 0) {
      navigate('/checkout');
    }
  };

  if (cart.length === 0) {
    return <div className="p-10 text-center text-xl">Your cart is empty! 🛒</div>;
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Your Order</h2>
      
      {/* Cart Items List */}
      <div className="space-y-4">
        {cart.map((item) => (
          <div key={item.id} className="flex justify-between items-center border-b pb-4">
            <div>
              <h3 className="font-semibold text-lg">{item.name}</h3>
              <p className="text-gray-500">Qty: {item.qty} × ₹{item.price}</p>
            </div>
            <button 
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 font-bold hover:text-red-700"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* Bill Section */}
      <div className="mt-8 p-4 bg-gray-100 rounded-lg">
        <div className="flex justify-between text-xl font-bold">
          <span>Total:</span>
          <span>₹{total}</span>
        </div>
        <button
          onClick={handleCheckout}
          className="w-full mt-4 bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;