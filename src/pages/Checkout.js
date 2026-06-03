import { Link } from 'react-router-dom';

const Checkout = () => {
  return (
    <div className="p-8 max-w-2xl mx-auto text-center">
      <h2 className="text-4xl font-bold mb-4">Checkout</h2>
      <p className="text-gray-700 mb-6">
        Your order is confirmed! Thank you for choosing FoodieApp.
        We are preparing your delivery and will update you with tracking details.
      </p>
      <Link
        to="/"
        className="inline-block bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600"
      >
        Back to Menu
      </Link>
    </div>
  );
};

export default Checkout;
