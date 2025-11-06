import { useState } from "react";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { MapPin, Building2, Upload, CheckCircle2 } from "lucide-react";

export default function RequestVerification() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    restaurantName: "",
    cuisineType: "",
    address: "",
    phone: "",
    mosqueName: "",
    description: "",
  });

  const progress = (step / 4) * 100;

  const handleNext = () => {
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="container max-w-3xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Request Halal Verification</h1>
          <p className="text-muted-foreground">Get your restaurant verified by a local mosque</p>
        </div>

        <div className="mb-8">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium">Step {step} of 4</span>
            <span className="text-sm text-muted-foreground">{progress}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              {step === 1 && "Restaurant Details"}
              {step === 2 && "Location & Contact"}
              {step === 3 && "Choose Mosque"}
              {step === 4 && "Upload Documentation"}
            </CardTitle>
            <CardDescription>
              {step === 1 && "Tell us about your restaurant"}
              {step === 2 && "Where can customers find you?"}
              {step === 3 && "Select a mosque for verification"}
              {step === 4 && "Upload photos and documents"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {step === 1 && (
                <>
                  <div className="space-y-2">
                    <label htmlFor="restaurantName" className="text-sm font-medium">
                      Restaurant Name <span className="text-destructive">*</span>
                    </label>
                    <Input
                      id="restaurantName"
                      placeholder="Mediterranean Grill"
                      value={formData.restaurantName}
                      onChange={(e) => setFormData({ ...formData, restaurantName: e.target.value })}
                      required
                      data-testid="input-restaurant-name"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="cuisineType" className="text-sm font-medium">
                      Cuisine Type <span className="text-destructive">*</span>
                    </label>
                    <Input
                      id="cuisineType"
                      placeholder="Middle Eastern, Mediterranean"
                      value={formData.cuisineType}
                      onChange={(e) => setFormData({ ...formData, cuisineType: e.target.value })}
                      required
                      data-testid="input-cuisine-type"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="description" className="text-sm font-medium">
                      Description
                    </label>
                    <Textarea
                      id="description"
                      placeholder="Brief description of your restaurant and halal practices..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={4}
                      data-testid="input-description"
                    />
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="space-y-2">
                    <label htmlFor="address" className="text-sm font-medium">
                      Address <span className="text-destructive">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="address"
                        placeholder="123 Main Street, City, State ZIP"
                        className="pl-9"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        required
                        data-testid="input-address"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Enter your full address or drop a pin on the map
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium">
                      Phone Number <span className="text-destructive">*</span>
                    </label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="(555) 123-4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      data-testid="input-phone"
                    />
                  </div>

                  <div className="aspect-video rounded-lg bg-muted flex items-center justify-center border-2 border-dashed">
                    <div className="text-center">
                      <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Interactive map will appear here</p>
                      <p className="text-xs text-muted-foreground">Drop a pin to mark your location</p>
                    </div>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <div className="space-y-2">
                    <label htmlFor="mosque" className="text-sm font-medium">
                      Select Mosque for Verification <span className="text-destructive">*</span>
                    </label>
                    <Select value={formData.mosqueName} onValueChange={(value) => setFormData({ ...formData, mosqueName: value })}>
                      <SelectTrigger data-testid="select-mosque">
                        <SelectValue placeholder="Choose a mosque" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="central">Central Mosque</SelectItem>
                        <SelectItem value="downtown">Downtown Islamic Center</SelectItem>
                        <SelectItem value="community">Community Mosque</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">
                      Choose the mosque closest to your location
                    </p>
                  </div>

                  <div className="space-y-4 mt-6">
                    {["central", "downtown", "community"].map((mosque) => (
                      <Card
                        key={mosque}
                        className={`cursor-pointer hover-elevate ${
                          formData.mosqueName === mosque ? "border-primary border-2" : ""
                        }`}
                        onClick={() => setFormData({ ...formData, mosqueName: mosque })}
                        data-testid={`card-mosque-${mosque}`}
                      >
                        <CardContent className="p-4 flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Building2 className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold mb-1">
                              {mosque === "central" && "Central Mosque"}
                              {mosque === "downtown" && "Downtown Islamic Center"}
                              {mosque === "community" && "Community Mosque"}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {mosque === "central" && "789 Mosque Street, Downtown"}
                              {mosque === "downtown" && "456 Center Ave, Midtown"}
                              {mosque === "community" && "321 Park Road, Uptown"}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {mosque === "central" && "1.2 miles away"}
                              {mosque === "downtown" && "2.5 miles away"}
                              {mosque === "community" && "3.8 miles away"}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </>
              )}

              {step === 4 && (
                <>
                  <div className="space-y-4">
                    <div className="border-2 border-dashed rounded-lg p-8 text-center hover-elevate cursor-pointer">
                      <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                      <p className="font-medium mb-1">Upload Photos & Documents</p>
                      <p className="text-sm text-muted-foreground mb-4">
                        Kitchen photos, meat supplier certificates, etc.
                      </p>
                      <Button type="button" variant="outline" data-testid="button-upload">
                        Choose Files
                      </Button>
                    </div>

                    <div className="bg-muted/30 rounded-lg p-4">
                      <h4 className="font-medium mb-3 flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                        Required Documents
                      </h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>• Photos of kitchen and food preparation areas</li>
                        <li>• Halal meat supplier certificates (if available)</li>
                        <li>• Photos of current food offerings</li>
                        <li>• Any existing halal certifications</li>
                      </ul>
                    </div>
                  </div>
                </>
              )}

              <div className="flex gap-3 pt-4 border-t">
                {step > 1 && (
                  <Button type="button" variant="outline" onClick={handleBack} data-testid="button-back">
                    Back
                  </Button>
                )}
                {step < 4 ? (
                  <Button type="button" onClick={handleNext} className="ml-auto" data-testid="button-next">
                    Continue
                  </Button>
                ) : (
                  <Button type="submit" className="ml-auto" data-testid="button-submit">
                    Submit Request
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
