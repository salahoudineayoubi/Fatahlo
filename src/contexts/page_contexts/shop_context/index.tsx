import React, { createContext, useContext, useState } from "react";

// Types de base
export interface Product {
  id: string;
  title: string;
  description?: string;
  category?: string;
  price?: number;
  stock?: number;
  collectionIds?: string[];
  // ...autres champs
}

export interface Collection {
  id: string;
  name: string;
  productIds: string[];
}

interface ShopContextType {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  collections: Collection[];
  setCollections: React.Dispatch<React.SetStateAction<Collection[]>>;
  // Ajoute ici d'autres setters ou helpers si besoin
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);

  return (
    <ShopContext.Provider value={{ products, setProducts, collections, setCollections }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used within a ShopProvider");
  return ctx;
};