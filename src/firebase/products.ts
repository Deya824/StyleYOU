import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
} from "firebase/firestore";

import { db } from "./firebase.config";
import { TProduct } from "@/types/product";
import { productsData } from "@/data/productsData";

const productsCollection = collection(db, "products");

export async function getAllProducts(): Promise<TProduct[]> {
  const q = query(productsCollection, orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as TProduct));
}

// Combined: static dummy data + real Firestore products, for listing pages
export async function getAllProductsMerged(): Promise<TProduct[]> {
  const firestoreProducts = await getAllProducts();
  return [...productsData, ...firestoreProducts];
}

export async function getProductById(id: string): Promise<TProduct | null> {
  const snap = await getDoc(doc(db, "products", id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as TProduct;
}

// Combined lookup: checks static data first, then Firestore
export async function getProductByIdAny(id: string): Promise<TProduct | null> {
  const staticMatch = productsData.find((p) => p.id === id);
  if (staticMatch) return staticMatch;

  return getProductById(id);
}

export async function addProduct(data: Omit<TProduct, "id">) {
  return addDoc(productsCollection, data);
}

export async function deleteProduct(id: string) {
  return deleteDoc(doc(db, "products", id));
}
