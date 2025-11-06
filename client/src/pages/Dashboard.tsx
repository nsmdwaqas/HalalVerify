import { useState } from "react";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CheckCircle2, Clock, Building2, Users, XCircle, Eye } from "lucide-react";
import meatImage from '@assets/generated_images/Halal_meat_preparation_da1d29c0.png';

//todo: remove mock functionality
const mockStats = {
  totalVerified: 42,
  pendingReviews: 8,
  thisMonth: 12,
};

const mockPendingRequests = [
  {
    id: "1",
    restaurantName: "New Halal Bistro",
    submittedDate: "2024-01-20",
    status: "pending",
    address: "123 Oak Street, Downtown",
  },
  {
    id: "2",
    restaurantName: "Spice Garden",
    submittedDate: "2024-01-18",
    status: "pending",
    address: "456 Maple Avenue, Midtown",
  },
];

const mockVerifiedRestaurants = [
  {
    id: "1",
    restaurantName: "Mediterranean Grill",
    verifiedDate: "2024-01-15",
    address: "123 Main Street, Downtown",
  },
  {
    id: "2",
    restaurantName: "Halal Corner",
    verifiedDate: "2024-01-10",
    address: "789 Broadway, Upper West",
  },
];

export default function Dashboard() {
  const [selectedRequest, setSelectedRequest] = useState<string | null>(null);
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [checklist, setChecklist] = useState({
    meatSource: false,
    noAlcohol: false,
    photosUploaded: false,
    kitchenInspected: false,
  });
  const [comments, setComments] = useState("");

  const handleReview = (id: string) => {
    setSelectedRequest(id);
    setReviewDialogOpen(true);
  };

  const handleApprove = () => {
    console.log("Approved request:", selectedRequest, { checklist, comments });
    setReviewDialogOpen(false);
  };

  const handleReject = () => {
    console.log("Rejected request:", selectedRequest, { comments });
    setReviewDialogOpen(false);
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="container max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Mosque Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage halal verification requests and certificates</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-3xl font-bold" data-testid="text-total-verified">{mockStats.totalVerified}</p>
                  <p className="text-sm text-muted-foreground">Total Verified</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-orange-500" />
                </div>
                <div>
                  <p className="text-3xl font-bold" data-testid="text-pending-reviews">{mockStats.pendingReviews}</p>
                  <p className="text-sm text-muted-foreground">Pending Reviews</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <Building2 className="h-6 w-6 text-blue-500" />
                </div>
                <div>
                  <p className="text-3xl font-bold" data-testid="text-this-month">{mockStats.thisMonth}</p>
                  <p className="text-sm text-muted-foreground">This Month</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="pending" className="space-y-6">
          <TabsList>
            <TabsTrigger value="pending" data-testid="tab-pending">
              Pending Requests
              <Badge variant="secondary" className="ml-2">{mockStats.pendingReviews}</Badge>
            </TabsTrigger>
            <TabsTrigger value="verified" data-testid="tab-verified">
              Verified Restaurants
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Verification Requests Awaiting Review</CardTitle>
                <CardDescription>Review and approve or reject restaurant verification requests</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockPendingRequests.map((request) => (
                    <Card key={request.id} data-testid={`card-request-${request.id}`}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg mb-1">{request.restaurantName}</h3>
                            <p className="text-sm text-muted-foreground mb-2">{request.address}</p>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span>Submitted: {request.submittedDate}</span>
                              <Badge variant="outline" className="text-orange-500 border-orange-500/30">
                                <Clock className="h-3 w-3 mr-1" />
                                Pending
                              </Badge>
                            </div>
                          </div>
                          <Button
                            onClick={() => handleReview(request.id)}
                            data-testid={`button-review-${request.id}`}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            Review
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="verified" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Verified Restaurants</CardTitle>
                <CardDescription>Restaurants you have verified and issued certificates to</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockVerifiedRestaurants.map((restaurant) => (
                    <Card key={restaurant.id} data-testid={`card-verified-${restaurant.id}`}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg mb-1">{restaurant.restaurantName}</h3>
                            <p className="text-sm text-muted-foreground mb-2">{restaurant.address}</p>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span>Verified: {restaurant.verifiedDate}</span>
                              <Badge variant="outline" className="text-primary border-primary/30">
                                <CheckCircle2 className="h-3 w-3 mr-1" />
                                Verified
                              </Badge>
                            </div>
                          </div>
                          <Button variant="outline" data-testid={`button-view-${restaurant.id}`}>
                            View Certificate
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={reviewDialogOpen} onOpenChange={setReviewDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Review Verification Request</DialogTitle>
            <DialogDescription>
              Review the restaurant details and complete the verification checklist
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Restaurant Information</h3>
              <div className="bg-muted/30 rounded-lg p-4 space-y-2">
                <p><span className="font-medium">Name:</span> New Halal Bistro</p>
                <p><span className="font-medium">Address:</span> 123 Oak Street, Downtown</p>
                <p><span className="font-medium">Cuisine:</span> Mediterranean, Middle Eastern</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Uploaded Photos</h3>
              <div className="grid grid-cols-2 gap-4">
                <img
                  src={meatImage}
                  alt="Kitchen"
                  className="w-full aspect-video object-cover rounded-lg"
                />
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center text-sm text-muted-foreground">
                  Additional photos
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Verification Checklist</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="meatSource"
                    checked={checklist.meatSource}
                    onCheckedChange={(checked) =>
                      setChecklist({ ...checklist, meatSource: checked as boolean })
                    }
                    data-testid="checkbox-meat-source"
                  />
                  <label htmlFor="meatSource" className="text-sm cursor-pointer">
                    Halal meat source verified (supplier certificates reviewed)
                  </label>
                </div>

                <div className="flex items-start gap-3">
                  <Checkbox
                    id="noAlcohol"
                    checked={checklist.noAlcohol}
                    onCheckedChange={(checked) =>
                      setChecklist({ ...checklist, noAlcohol: checked as boolean })
                    }
                    data-testid="checkbox-no-alcohol"
                  />
                  <label htmlFor="noAlcohol" className="text-sm cursor-pointer">
                    No alcohol or prohibited ingredients used
                  </label>
                </div>

                <div className="flex items-start gap-3">
                  <Checkbox
                    id="photosUploaded"
                    checked={checklist.photosUploaded}
                    onCheckedChange={(checked) =>
                      setChecklist({ ...checklist, photosUploaded: checked as boolean })
                    }
                    data-testid="checkbox-photos"
                  />
                  <label htmlFor="photosUploaded" className="text-sm cursor-pointer">
                    Photos uploaded and reviewed (kitchen, food prep areas)
                  </label>
                </div>

                <div className="flex items-start gap-3">
                  <Checkbox
                    id="kitchenInspected"
                    checked={checklist.kitchenInspected}
                    onCheckedChange={(checked) =>
                      setChecklist({ ...checklist, kitchenInspected: checked as boolean })
                    }
                    data-testid="checkbox-kitchen"
                  />
                  <label htmlFor="kitchenInspected" className="text-sm cursor-pointer">
                    Kitchen inspection completed (in-person or virtual)
                  </label>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="comments" className="font-semibold mb-2 block">
                Comments / Notes
              </label>
              <Textarea
                id="comments"
                placeholder="Add any additional notes or requirements..."
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                rows={4}
                data-testid="textarea-comments"
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="destructive"
              onClick={handleReject}
              data-testid="button-reject"
            >
              <XCircle className="h-4 w-4 mr-2" />
              Reject
            </Button>
            <Button
              onClick={handleApprove}
              disabled={!Object.values(checklist).every(Boolean)}
              data-testid="button-approve"
            >
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Approve & Issue Certificate
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
