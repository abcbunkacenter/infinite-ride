import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { T } from "@/components/T";
import { Navigation } from "@/components/navigation";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full bg-infinity-black text-white">
      <Navigation />
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-md mx-4 glass-card">
          <CardContent className="pt-6">
            <div className="flex mb-4 gap-2 items-center">
              <AlertCircle className="h-8 w-8 text-red-500" />
              <h1 className="text-2xl font-bold">
                <T id="not_found_title" />
              </h1>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              <T id="not_found_desc" />
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
