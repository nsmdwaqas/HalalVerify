import { useRoute } from "wouter";
import Header from "@/components/Header";
import QRCodeDisplay from "@/components/QRCodeDisplay";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, CheckCircle2, Calendar, Shield, Download, Share2 } from "lucide-react";

//todo: remove mock functionality
const mockCertificate = {
  id: "1",
  restaurantName: "Mediterranean Grill",
  mosqueName: "Central Mosque",
  mosqueAddress: "789 Mosque Street, Downtown, NY 10001",
  verifiedDate: "January 15, 2024",
  verificationId: "HV-2024-001-MG",
  checklist: [
    { item: "Halal meat source verified", checked: true },
    { item: "No alcohol used in preparation", checked: true },
    { item: "Kitchen inspection completed", checked: true },
    { item: "Photo documentation on file", checked: true },
  ],
};

export default function Certificate() {
  const [, params] = useRoute("/certificate/:id");
  const id = params?.id || "1";
  const certificateUrl = `https://halalverify.app/certificate/${id}`;

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${mockCertificate.restaurantName} - Halal Verification`,
        text: `Check out the halal verification certificate for ${mockCertificate.restaurantName}`,
        url: certificateUrl,
      });
    } else {
      console.log("Share functionality triggered");
    }
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <Header />
      
      <div className="container max-w-4xl mx-auto px-4 py-12">
        <div className="flex justify-end gap-2 mb-6 print:hidden">
          <Button variant="outline" onClick={handleShare} data-testid="button-share">
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
          <Button variant="outline" onClick={handlePrint} data-testid="button-print">
            <Download className="h-4 w-4 mr-2" />
            Print Certificate
          </Button>
        </div>

        <Card className="border-4 border-primary/20 bg-background">
          <CardContent className="p-8 md:p-12">
            <div className="text-center mb-8 border-b pb-8">
              <div className="flex justify-center mb-4">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="h-10 w-10 text-primary" />
                </div>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Halal Verification Certificate
              </h1>
              <p className="text-muted-foreground">Official Mosque Certification</p>
            </div>

            <div className="text-center mb-8">
              <p className="text-sm text-muted-foreground mb-2">This certifies that</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="text-restaurant-name">
                {mockCertificate.restaurantName}
              </h2>
              <p className="text-xl mb-8">
                has been verified and approved as a{" "}
                <span className="text-primary font-semibold">Halal-Certified Restaurant</span>
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/30">
                <Building2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium mb-1">Verified By</p>
                  <p className="font-semibold">{mockCertificate.mosqueName}</p>
                  <p className="text-sm text-muted-foreground">{mockCertificate.mosqueAddress}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/30">
                <Calendar className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium mb-1">Verification Date</p>
                  <p className="font-semibold">{mockCertificate.verifiedDate}</p>
                  <p className="text-sm text-muted-foreground">Certificate ID: {mockCertificate.verificationId}</p>
                </div>
              </div>
            </div>

            <div className="mb-8 p-6 rounded-lg bg-muted/30">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                Verification Checklist
              </h3>
              <div className="space-y-3">
                {mockCertificate.checklist.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>{item.item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center pt-6 border-t">
              <p className="text-sm text-muted-foreground mb-4">
                Scan QR code to verify authenticity
              </p>
              <QRCodeDisplay url={certificateUrl} size={180} />
              <p className="text-xs text-muted-foreground mt-4">
                {certificateUrl}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t text-center text-sm text-muted-foreground">
              <p>
                This certificate confirms that the restaurant meets halal standards as verified by{" "}
                {mockCertificate.mosqueName}. For questions or concerns, please contact the mosque directly.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
