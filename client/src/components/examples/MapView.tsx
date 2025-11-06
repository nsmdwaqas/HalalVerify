import MapView from '../MapView';

export default function MapViewExample() {
  const mockRestaurants = [
    { id: "1", name: "Mediterranean Grill", lat: 40.7128, lng: -74.0060, mosqueName: "Central Mosque" },
    { id: "2", name: "Spice Palace", lat: 40.7200, lng: -74.0100, mosqueName: "Downtown Islamic Center" },
    { id: "3", name: "Halal Corner", lat: 40.7080, lng: -74.0020, mosqueName: "Community Mosque" },
  ];

  return (
    <div className="w-full h-[500px]">
      <MapView
        restaurants={mockRestaurants}
        center={[40.7128, -74.0060]}
        zoom={13}
        onMarkerClick={(id) => console.log("Restaurant clicked:", id)}
      />
    </div>
  );
}
