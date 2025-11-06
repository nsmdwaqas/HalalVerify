import { useRoute } from "wouter";
import Header from "@/components/Header";
import VerificationBadge from "@/components/VerificationBadge";
import QRCodeDisplay from "@/components/QRCodeDisplay";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Clock, CheckCircle2, Building2 } from "lucide-react";
import { Link } from "wouter";
import restaurantImage from '@assets/generated_images/Restaurant_dining_interior_e5005fef.png';
import foodImage1 from '@assets/generated_images/Halal_restaurant_food_platter_eb288094.png';
import foodImage2 from '@assets/generated_images/Shawarma_wrap_closeup_55de574b.png';
import foodImage3 from '@assets/generated_images/Biryani_dish_closeup_6cfae222.png';

//todo: remove mock functionality
const mockRestaurant = {
  id: "1",
  name: "Mediterranean Grill",
  cuisineType: "Middle Eastern, Mediterranean",
  address: "123 Main Street, Downtown, NY 10001",
  phone: "(555) 123-4567",
  hours: "Mon-Sun: 11:00 AM - 10:00 PM",
  description: "Authentic Mediterranean cuisine prepared with halal ingredients. Our kitchen follows strict halal guidelines and all meat is sourced from certified halal suppliers.",
  mosqueName: "Central Mosque",
  mosqueAddress: "789 Mosque Street, Downtown",
  verifiedDate: "January 15, 2024",
  certificateUrl: "https://halalverify.app/certificate/1",
  images: [restaurantImage, foodImage1, foodImage2, foodImage3],
};

export default function RestaurantDetail() {
  const [, params] = useRoute("/restaurant/:id");
  const id = params?.id || "1";

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="relative h-[40vh] overflow-hidden">
        <img
          src={mockRestaurant.images[0]}
          alt={mockRestaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="container max-w-6xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              {mockRestaurant.name}
            </h1>
            <p className="text-xl text-white/90">{mockRestaurant.cuisineType}</p>
          </div>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <main className="flex-1 space-y-8">
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Address</p>
                    <p className="text-muted-foreground">{mockRestaurant.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="text-muted-foreground">{mockRestaurant.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Hours</p>
                    <p className="text-muted-foreground">{mockRestaurant.hours}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>About</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{mockRestaurant.description}</p>
              </CardContent>
            </Card>

            <div>
              <h2 className="text-2xl font-bold mb-4">Gallery</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {mockRestaurant.images.map((image, index) => (
                  <div key={index} className="aspect-square rounded-lg overflow-hidden">
                    <img
                      src={image}
                      alt={`${mockRestaurant.name} ${index + 1}`}
                      className="w-full h-full object-cover hover-elevate"
                      data-testid={`img-gallery-${index}`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </main>

          <aside className="lg:w-80">
            <Card className="sticky top-20 border-2 border-primary/20">
              <CardHeader className="space-y-4">
                <VerificationBadge mosqueName={mockRestaurant.mosqueName} size="lg" />
                <CardTitle>Halal Verification</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <Building2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-sm">Verified By</p>
                      <p className="text-sm text-muted-foreground">{mockRestaurant.mosqueName}</p>
                      <p className="text-xs text-muted-foreground">{mockRestaurant.mosqueAddress}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-sm">Verified On</p>
                      <p className="text-sm text-muted-foreground">{mockRestaurant.verifiedDate}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <p className="text-sm font-medium mb-3">Verification Checklist</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                      <span>Halal meat source verified</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                      <span>No alcohol or prohibited items</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                      <span>Kitchen inspection completed</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                      <span>Photo documentation on file</span>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <p className="text-sm font-medium mb-4 text-center">Digital Certificate</p>
                  <QRCodeDisplay url={mockRestaurant.certificateUrl} size={160} />
                  <p className="text-xs text-center text-muted-foreground mt-3">
                    Scan to view verification certificate
                  </p>
                </div>

                <Link href={`/certificate/${id}`}>
                  <Button className="w-full" data-testid="button-view-certificate">
                    View Certificate
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
