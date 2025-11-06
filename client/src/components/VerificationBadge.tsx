import { Building2, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface VerificationBadgeProps {
  mosqueName: string;
  size?: "sm" | "lg";
  className?: string;
}

export default function VerificationBadge({ mosqueName, size = "sm", className = "" }: VerificationBadgeProps) {
  const isLarge = size === "lg";
  
  return (
    <Badge
      variant="outline"
      className={`gap-1.5 border-primary/30 bg-primary/5 text-primary hover:bg-primary/10 ${
        isLarge ? "text-base px-3 py-1.5" : "text-xs"
      } ${className}`}
      data-testid="badge-verification"
    >
      <CheckCircle2 className={isLarge ? "h-5 w-5" : "h-3.5 w-3.5"} />
      <Building2 className={isLarge ? "h-4 w-4" : "h-3 w-3"} />
      <span className="font-medium">Verified by {mosqueName}</span>
    </Badge>
  );
}
