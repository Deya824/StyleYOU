"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { addProduct } from "@/firebase/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function AddProductForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const data = {
      title: formData.get("title") as string,
      shortDescription: formData.get("shortDescription") as string,
      description: formData.get("fullDescription") as string,
      category: (formData.get("category") as string) || "General",
      price: Number(formData.get("price")),
      stock: Number(formData.get("stock")) || 0,
      rating: 4.5,
      featured: false,
      image:
        (formData.get("image") as string) ||
        "https://images.unsplash.com/photo-1445205170230-053b83016050",
      createdAt: new Date().toISOString(),
    };

    try {
      await addProduct(data);
      router.push("/products/manage");
      router.refresh();
    } catch (err) {
      console.error("Error adding product: ", err);
      setError("Something went wrong while adding the product. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="grid gap-2">
        <Label>Title</Label>
        <Input name="title" required placeholder="Enter product title" />
      </div>

      <div className="grid gap-2">
        <Label>Category</Label>
        <Input name="category" required placeholder="e.g. Dresses, Outerwear" />
      </div>

      <div className="grid gap-2">
        <Label>Short Description</Label>
        <Input name="shortDescription" required placeholder="A brief summary" />
      </div>

      <div className="grid gap-2">
        <Label>Full Description</Label>
        <Textarea
          name="fullDescription"
          required
          placeholder="Detailed product information"
          className="min-h-32"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label>Price ($)</Label>
          <Input type="number" step="0.01" name="price" required placeholder="0.00" />
        </div>
        <div className="grid gap-2">
          <Label>Stock</Label>
          <Input type="number" name="stock" required placeholder="0" />
        </div>
      </div>

      <div className="grid gap-2">
        <Label>Image URL (Optional)</Label>
        <Input name="image" placeholder="https://example.com/image.jpg" />
      </div>

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Adding Item..." : "Submit (Add Product)"}
      </Button>
    </form>
  );
}