import { db } from "@/firebase/firebase.config";
import { collection, addDoc } from "firebase/firestore";
import { productsData } from "@/data/productsData";

export async function seedDatabase() {
  for (const product of productsData) {
    await addDoc(collection(db, "products"), product);
  }
  console.log("Database seeded!");
}