import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AddProductForm } from "@/components/forms/AddProductForm";

export default function AddProductPage() {
  return (
    <ProtectedRoute>
      {/* Added mx-auto and px-4 for centering and mobile responsiveness */}
      <div className="container py-10 max-w-2xl mx-auto px-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Add New Product</CardTitle>
          </CardHeader>
          <CardContent>
            <AddProductForm />
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  );
}
