import RestaurantCard from '../RestaurantCard';
import foodImage from '@assets/generated_images/Halal_restaurant_food_platter_eb288094.png';

export default function RestaurantCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <RestaurantCard
        id="1"
        name="Mediterranean Grill"
        cuisineType="Middle Eastern, Mediterranean"
        address="123 Main Street, Downtown"
        mosqueName="Central Mosque"
        imageUrl={foodImage}
        distance="0.8 miles away"
      />
    </div>
  );
}
