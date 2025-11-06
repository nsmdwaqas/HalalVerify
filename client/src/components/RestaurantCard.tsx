import { MapPin } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import VerificationBadge from "./VerificationBadge";
import { Link } from "wouter";

interface RestaurantCardProps {
  id: string;
  name: string;
  cuisineType: string;
  address: string;
  mosqueName: string;
  imageUrl: string;
  distance?: string;
}

export default function RestaurantCard({
  id,
  name,
  cuisineType,
  address,
  mosqueName,
  imageUrl,
  distance,
}: RestaurantCardProps) {
  return (
    <Link href={`/restaurant/${id}`}>
      <Card className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer h-full" data-testid={`card-restaurant-${id}`}>
        <div className="relative aspect-video overflow-hidden">
          <img
            src={imageUrl}
            alt={name}
            className="object-cover w-full h-full"
            data-testid={`img-restaurant-${id}`}
          />
          <div className="absolute top-2 right-2">
            <VerificationBadge mosqueName={mosqueName} size="sm" />
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="text-lg font-semibold mb-1" data-testid={`text-name-${id}`}>{name}</h3>
          <p className="text-sm text-muted-foreground mb-2">{cuisineType}</p>
          <div className="flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <span className="line-clamp-1">{address}</span>
          </div>
        </CardContent>
        {distance && (
          <CardFooter className="px-4 pb-4 pt-0">
            <p className="text-sm text-muted-foreground">{distance}</p>
          </CardFooter>
        )}
      </Card>
    </Link>
  );
}
