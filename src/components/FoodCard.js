import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const FoodCard = ({ food }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="border p-4 rounded-xl shadow-lg hover:scale-105 transition-transform">
      <img
        src={food.image}
        alt={food.name}
        className="h-40 w-full object-cover rounded-md"
      />
      <div className="mt-3">
        <h3 className="text-xl font-bold">{food.name}</h3>
        {food.description && (
          <p className="text-gray-600 text-sm mt-1">{food.description}</p>
        )}
        <p className="text-gray-800 font-semibold mt-2">₹{food.price}</p>
      </div>
      <button
        onClick={() => addToCart(food)}
        className="mt-4 bg-orange-500 text-white px-4 py-2 rounded-lg w-full font-semibold"
      >
        Add to Cart
      </button>
    </div>
  );
};
export default FoodCard;