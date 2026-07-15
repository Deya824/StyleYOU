"use client";

import { useEffect, useState, useMemo } from "react"; // Added useMemo for efficiency
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingCart, Star } from "lucide-react";
import { collection, getDocs } from "firebase/firestore";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"; // Ensure this is installed
import { TProduct } from "@/types/product";
import { productsData } from "@/data/productsData";
import { db } from "@/firebase/firebase.config";

export const ProductsSection = () => {
  const [products, setProducts] = useState<TProduct[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filtering states
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const firebaseProducts = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as TProduct[];

        setProducts([...productsData, ...firebaseProducts]);
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts(productsData);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  // Filter logic
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "all" || product.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, category]);

  if (loading) {
    return (
      <section className="container py-20">
        <p className="text-center text-muted-foreground">Loading products...</p>
      </section>
    );
  }

  return (
    <section className="container py-20 mx-auto px-4">
      <div className="mb-12 space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">All Products</h2>
            <p className="mt-2 text-muted-foreground">Discover our most popular products.</p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/products" className="flex items-center">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Search and Filter UI */}
        <div className="flex gap-4">
          <Input 
            placeholder="Search products..." 
            className="max-w-xs"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select 
            className="rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            {/* Add other categories as needed */}
          </select>
        </div>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="group overflow-hidden rounded-xl border bg-background transition-all hover:shadow-lg"
          >
            {/* ... (Keep your existing Card UI exactly the same) ... */}
            <div className="relative aspect-square overflow-hidden">
              <Image src={product.image || "/placeholder.jpg"} alt={product.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" />
            </div>
            <div className="space-y-3 p-5">
              <span className="text-sm text-muted-foreground uppercase">{product.category}</span>
              <h3 className="line-clamp-1 text-xl font-semibold">{product.title}</h3>
              <p className="line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
              <div className="flex items-center justify-between pt-2">
                <span className="text-2xl font-bold text-primary">${product.price}</span>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{product.rating || 4.5}</span>
                </div>
              </div>
              <Button asChild className="w-full">
                <Link href={`/products/${product.id}`}>
                  <ShoppingCart className="mr-2 h-4 w-4" /> View Details
                </Link>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductsSection;