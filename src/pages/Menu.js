import FoodCard from '../components/FoodCard';
import menuItems from '../data/menu';

const Menu = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold mb-6">Our Menu</h1>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {menuItems.map(item => <FoodCard key={item.id} food={item} />)}
    </div>
  </div>
);
export default Menu;