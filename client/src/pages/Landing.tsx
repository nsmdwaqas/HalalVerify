import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, CheckCircle2, QrCode, Building2, Users, Shield } from "lucide-react";
import Header from "@/components/Header";
import heroImage from '@assets/generated_images/Mosque_architecture_hero_image_8066f947.png';

export default function Landing() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Mosque architecture"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>
        
        <div className="relative z-10 container max-w-5xl mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Discover Mosque-Verified Halal Restaurants
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-white/90 max-w-3xl mx-auto">
            Trust in every meal with restaurants verified by local mosques
          </p>
          <p className="text-lg mb-8 text-white/80 max-w-2xl mx-auto">
            Find authentic halal dining with digital certificates and QR verification
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Link href="/restaurants">
              <Button size="lg" className="text-lg px-8 py-6 min-h-12" data-testid="button-find-restaurants">
                Find Restaurants Near Me
              </Button>
            </Link>
            <Link href="/request-verification">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 min-h-12 bg-background/10 backdrop-blur border-white/30 text-white hover:bg-background/20"
                data-testid="button-request-verification"
              >
                Request Verification
              </Button>
            </Link>
          </div>
          
          <p className="text-sm text-white/70">
            <strong className="text-white">150+</strong> Restaurants Verified by <strong className="text-white">25+</strong> Mosques
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">How It Works</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            A simple, trusted process connecting mosques, restaurants, and the community
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Discover Restaurants</h3>
                <p className="text-muted-foreground">
                  Browse our interactive map to find mosque-verified halal restaurants in your area
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Mosque Verification</h3>
                <p className="text-muted-foreground">
                  Local mosques verify meat sources, ingredients, and preparation methods
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <QrCode className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Digital Certificate</h3>
                <p className="text-muted-foreground">
                  Each verified restaurant receives a digital certificate with a unique QR code
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-20 h-20 mb-6 rounded-lg bg-primary/10 flex items-center justify-center">
                <Shield className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Trust & Transparency</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Every verification includes a detailed checklist reviewed by mosque officials:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Halal meat source verification</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>No alcohol or prohibited ingredients</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Kitchen and preparation inspection</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Photo documentation required</span>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6">
                <Building2 className="h-8 w-8 text-primary mb-3" />
                <p className="text-3xl font-bold mb-1">25+</p>
                <p className="text-sm text-muted-foreground">Partner Mosques</p>
              </Card>
              <Card className="p-6">
                <Users className="h-8 w-8 text-primary mb-3" />
                <p className="text-3xl font-bold mb-1">150+</p>
                <p className="text-sm text-muted-foreground">Verified Restaurants</p>
              </Card>
              <Card className="p-6">
                <CheckCircle2 className="h-8 w-8 text-primary mb-3" />
                <p className="text-3xl font-bold mb-1">500+</p>
                <p className="text-sm text-muted-foreground">Verifications This Year</p>
              </Card>
              <Card className="p-6">
                <QrCode className="h-8 w-8 text-primary mb-3" />
                <p className="text-3xl font-bold mb-1">100%</p>
                <p className="text-sm text-muted-foreground">Digital Certificates</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <Building2 className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-3">For Mosque Admins</h3>
              <p className="text-muted-foreground mb-6">
                Help your community find trusted halal restaurants. Review verification requests and issue digital certificates.
              </p>
              <Link href="/dashboard">
                <Button className="w-full" data-testid="button-mosque-admin">
                  Access Mosque Dashboard
                </Button>
              </Link>
            </Card>

            <Card className="p-8">
              <Users className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-3">For Restaurant Owners</h3>
              <p className="text-muted-foreground mb-6">
                Get verified by local mosques to build trust with the halal community. Receive a digital certificate and QR code.
              </p>
              <Link href="/request-verification">
                <Button variant="outline" className="w-full" data-testid="button-restaurant-owner">
                  Request Verification
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      <footer className="border-t py-8">
        <div className="container max-w-6xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 HalalVerify. Connecting communities through trusted halal verification.</p>
        </div>
      </footer>
    </div>
  );
}
