import { useState } from "react";
import Header from "@/components/Header";
import MapView from "@/components/MapView";
import RestaurantCard from "@/components/RestaurantCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Search, Filter, MapIcon, List } from "lucide-react";
import foodImage1 from '@assets/generated_images/Halal_restaurant_food_platter_eb288094.png';
import foodImage2 from '@assets/generated_images/Restaurant_dining_interior_e5005fef.png';
import foodImage3 from '@assets/generated_images/Shawarma_wrap_closeup_55de574b.png';
import foodImage4 from '@assets/generated_images/Biryani_dish_closeup_6cfae222.png';

//todo: remove mock functionality
const mockRestaurants = [
  {
    id: "1",
    name: "Mediterranean Grill",
    cuisineType: "Middle Eastern, Mediterranean",
    address: "123 Main Street, Downtown",
    mosqueName: "Central Mosque",
    imageUrl: foodImage1,
    distance: "0.8 miles",
    lat: 40.7128,
    lng: -74.0060,
  },
  {
    id: "2",
    name: "Spice Palace",
    cuisineType: "Indian, Pakistani",
    address: "456 Park Avenue, Midtown",
    mosqueName: "Downtown Islamic Center",
    imageUrl: foodImage2,
    distance: "1.2 miles",
    lat: 40.7200,
    lng: -74.0100,
  },
  {
    id: "3",
    name: "Halal Corner",
    cuisineType: "Turkish, Mediterranean",
    address: "789 Broadway, Upper West",
    mosqueName: "Community Mosque",
    imageUrl: foodImage3,
    distance: "2.1 miles",
    lat: 40.7080,
    lng: -74.0020,
  },
  {
    id: "4",
    name: "Royal Biryani House",
    cuisineType: "Indian, Bangladeshi",
    address: "321 5th Street, East Side",
    mosqueName: "Central Mosque",
    imageUrl: foodImage4,
    distance: "1.5 miles",
    lat: 40.7150,
    lng: -74.0080,
  },
];

export default function Restaurants() {
  const [view, setView] = useState<"map" | "list">("map");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMosque, setSelectedMosque] = useState("all");
  const [distance, setDistance] = useState([5]);

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="container max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Find Halal Restaurants</h1>
          <p className="text-muted-foreground">Discover mosque-verified halal dining near you</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-80 space-y-6">
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search restaurants..."
                  className="pl-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-search"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Mosque</label>
                <Select value={selectedMosque} onValueChange={setSelectedMosque}>
                  <SelectTrigger data-testid="select-mosque">
                    <SelectValue placeholder="All mosques" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Mosques</SelectItem>
                    <SelectItem value="central">Central Mosque</SelectItem>
                    <SelectItem value="downtown">Downtown Islamic Center</SelectItem>
                    <SelectItem value="community">Community Mosque</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium">Distance</label>
                  <span className="text-sm text-muted-foreground">{distance[0]} miles</span>
                </div>
                <Slider
                  value={distance}
                  onValueChange={setDistance}
                  max={10}
                  step={1}
                  className="w-full"
                  data-testid="slider-distance"
                />
              </div>

              <div className="flex gap-2">
                <Button
                  variant={view === "map" ? "default" : "outline"}
                  className="flex-1"
                  onClick={() => setView("map")}
                  data-testid="button-map-view"
                >
                  <MapIcon className="h-4 w-4 mr-2" />
                  Map
                </Button>
                <Button
                  variant={view === "list" ? "default" : "outline"}
                  className="flex-1"
                  onClick={() => setView("list")}
                  data-testid="button-list-view"
                >
                  <List className="h-4 w-4 mr-2" />
                  List
                </Button>
              </div>
            </div>
          </aside>

          <main className="flex-1">
            {view === "map" ? (
              <div className="h-[70vh] rounded-lg overflow-hidden border">
                <MapView
                  restaurants={mockRestaurants}
                  center={[40.7128, -74.0060]}
                  zoom={13}
                  onMarkerClick={(id) => console.log("Restaurant clicked:", id)}
                />
              </div>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {mockRestaurants.map((restaurant) => (
                  <RestaurantCard key={restaurant.id} {...restaurant} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
