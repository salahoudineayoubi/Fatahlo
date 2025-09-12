import TshirtImg from "@assets/images/products/tshirt.png"
import TshirtImg2 from "@assets/images/products/tshirt2.png"
export const products = [
  {
    id: 1,
    name: "Red Shoes",
    images: [TshirtImg],
    category: "Shoes",
    color: "Red",
    size: "M",
    price: 120,
    rating: 4.5,
    newArrival: true,
    bestSeller: false,
    sales: 120,
    stock: 3 // 👈 Ajoute cette ligne
  },
  {
    id: 2,
    name: "Blue Shirt",
    images: [TshirtImg2],
    category: "Clothes",
    color: "Blue",
    size: "L",
    price: 60,
    rating: 4.0,
    newArrival: false,
    bestSeller: true,
    sales: 95,
    stock: 12 // 👈
  },
  {
    id: 3,
    name: "Green Shoes",
    images: [TshirtImg],
    category: "Shoes",
    color: "Green",
    size: "S",
    price: 90,
    rating: 3.8,
    newArrival: false,
    bestSeller: false,
    sales: 60
  },
  {
    id: 4,
    name: "Black Shirt",
    images: [TshirtImg2],
    category: "Clothes",
    color: "Black",
    size: "M",
    price: 70,
    rating: 4.2,
    newArrival: true,
    bestSeller: false,
    sales: 80
  },
  {
    id: 5,
    name: "Blue Shoes",
    images: [TshirtImg],
    category: "Shoes",
    color: "Blue",
    size: "XL",
    price: 130,
    rating: 4.7,
    newArrival: false,
    bestSeller: true,
    sales: 150
  },
  {
    id: 6,
    name: "Red Shirt",
    images: [TshirtImg2],
    category: "Clothes",
    color: "Red",
    size: "S",
    price: 55,
    rating: 3.9,
    newArrival: false,
    bestSeller: false,
    sales: 45
  },
  {
    id: 7,
    name: "Black Shoes",
    images: [TshirtImg],
    category: "Shoes",
    color: "Black",
    size: "L",
    price: 110,
    rating: 4.1,
    newArrival: false,
    bestSeller: false,
    sales: 70
  },
  {
    id: 8,
    name: "Green Shirt",
    images: [TshirtImg2],
    category: "Clothes",
    color: "Green",
    size: "XL",
    price: 65,
    rating: 4.3,
    newArrival: true,
    bestSeller: false,
    sales: 55
  },
  {
    id: 9,
    name: "Red Accessories",
    images: [TshirtImg],
    category: "Accessories",
    color: "Red",
    size: "M",
    price: 30,
    rating: 4.0,
    newArrival: false,
    bestSeller: false,
    sales: 30
  },
  {
    id: 10,
    name: "Blue Accessories",
    images: [TshirtImg2],
    category: "Accessories",
    color: "Blue",
    size: "L",
    price: 35,
    rating: 4.2,
    newArrival: false,
    bestSeller: true,
    sales: 100
  },
  {
    id: 11,
    name: "Green Accessories",
    images: [TshirtImg],
    category: "Accessories",
    color: "Green",
    size: "S",
    price: 28,
    rating: 3.7,
    newArrival: false,
    bestSeller: false,
    sales: 25
  },
  {
    id: 12,
    name: "Black Accessories",
    images: [TshirtImg2],
    category: "Accessories",
    color: "Black",
    size: "XL",
    price: 40,
    rating: 4.4,
    newArrival: true,
    bestSeller: false,
    sales: 60
  },
  {
    id: 13,
    name: "Red Shoes Pro",
    images: [TshirtImg],
    category: "Shoes",
    color: "Red",
    size: "XL",
    price: 150,
    rating: 4.8,
    newArrival: false,
    bestSeller: true,
    sales: 170
  },
  {
    id: 14,
    name: "Blue Shirt Slim",
    images: [TshirtImg2],
    category: "Clothes",
    color: "Blue",
    size: "M",
    price: 75,
    rating: 4.1,
    newArrival: false,
    bestSeller: false,
    sales: 40
  },
  {
    id: 15,
    name: "Green Shoes Lite",
    images: [TshirtImg],
    category: "Shoes",
    color: "Green",
    size: "L",
    price: 95,
    rating: 4.0,
    newArrival: true,
    bestSeller: false,
    sales: 65
  },
  {
    id: 16,
    name: "Black Shirt Classic",
    images: [TshirtImg2],
    category: "Clothes",
    color: "Black",
    size: "S",
    price: 68,
    rating: 3.8,
    newArrival: false,
    bestSeller: false,
    sales: 35
  },
  {
    id: 17,
    name: "Blue Shoes Max",
    images: [TshirtImg],
    category: "Shoes",
    color: "Blue",
    size: "S",
    price: 140,
    rating: 4.6,
    newArrival: false,
    bestSeller: true,
    sales: 160
  },
  {
    id: 18,
    name: "Red Shirt Sport",
    images: [TshirtImg2],
    category: "Clothes",
    color: "Red",
    size: "XL",
    price: 80,
    rating: 4.3,
    newArrival: true,
    bestSeller: false,
    sales: 50
  },
  {
    id: 19,
    name: "Green Accessories Pro",
    images: [TshirtImg],
    category: "Accessories",
    color: "Green",
    size: "M",
    price: 38,
    rating: 4.2,
    newArrival: false,
    bestSeller: false,
    sales: 20
  },
  {
    id: 20,
    name: "Black Accessories Max",
    images: [TshirtImg2],
    category: "Accessories",
    color: "Black",
    size: "L",
    price: 45,
    rating: 4.5,
    newArrival: false,
    bestSeller: true,
    sales: 110
  }
]

// Mock product data until you integrate with Supabase

export interface ProductImage {
  id: number
  url: string
  alt: string
}

export interface ProductVariant {
  id: number
  name: string
  inStock: boolean
}

export interface ProductColor {
  id: number
  name: string
  value: string
}

export interface Review {
  id: number
  userName: string
  rating: number
  date: string
  title: string
  comment: string
  helpful: number
}

export interface Product {
  id: number
  name: string
  description: string
  price: number
  comparePrice?: number
  rating: number
  reviewCount: number
  sku: string
  images: ProductImage[]
  sizes: ProductVariant[]
  colors: ProductColor[]
  reviews: Review[]
  details: string[]
  material: string
  category: string
  tags: string[]
}

export interface RelatedProduct {
  id: number
  name: string
  price: number
  imageUrl: string
  rating: number
  reviewCount: number
}

// Main product example
export const product: Product = {
  id: 1,
  name: "Premium Leather High-Top Sneakers",
  description:
    "Handcrafted premium leather sneakers built for comfort and style. These versatile shoes feature a cushioned insole, durable rubber outsole, and premium materials throughout.",
  price: 189.99,
  comparePrice: 229.99,
  rating: 4.5,
  reviewCount: 127,
  sku: "PLHT-001-BLK",
  images: [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1491553895911-0055eca6402d",
      alt: "Black leather sneaker front view"
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28",
      alt: "Black leather sneaker angled view"
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1560343090-f0409e92791a",
      alt: "Black leather sneaker side view"
    },
    {
      id: 4,
      url: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28",
      alt: "Black leather sneaker back view"
    }
  ],
  sizes: [
    { id: 1, name: "US 7", inStock: true },
    { id: 2, name: "US 8", inStock: true },
    { id: 3, name: "US 9", inStock: true },
    { id: 4, name: "US 10", inStock: true },
    { id: 5, name: "US 11", inStock: false },
    { id: 6, name: "US 12", inStock: true }
  ],
  colors: [
    { id: 1, name: "Black", value: "#000000" },
    { id: 2, name: "Brown", value: "#964B00" },
    { id: 3, name: "White", value: "#788994" },
    { id: 4, name: "Navy", value: "#000080" }
  ],
  reviews: [
    {
      id: 1,
      userName: "Alex Johnson",
      rating: 5,
      date: "2023-11-15",
      title: "Perfect fit and incredibly comfortable",
      comment:
        "I've been wearing these sneakers daily for about a month now and they're absolutely fantastic. The leather quality is top-notch and they're breaking in beautifully. Very pleased with this purchase.",
      helpful: 24
    },
    {
      id: 2,
      userName: "Jamie Smith",
      rating: 4,
      date: "2023-10-22",
      title: "Great quality but runs slightly small",
      comment:
        "The craftsmanship is excellent and the materials are premium as advertised. My only complaint is that they run slightly smaller than expected. I'd recommend sizing up half a size.",
      helpful: 18
    },
    {
      id: 3,
      userName: "Morgan Taylor",
      rating: 5,
      date: "2023-09-30",
      title: "Worth every penny",
      comment:
        "These are now my go-to sneakers. They look fantastic with both casual and semi-formal outfits. The comfort level is exceptional and they required almost no break-in time.",
      helpful: 12
    }
  ],
  details: [
    "Premium full-grain leather upper",
    "Cushioned insole with arch support",
    "Rubber outsole with traction pattern",
    "Breathable cotton lining",
    "Metal eyelets and waxed cotton laces"
  ],
  material: "Full-grain leather, rubber, cotton",
  category: "Footwear",
  tags: ["sneakers", "leather", "high-top", "premium"]
}

// Related products
export const relatedProducts: RelatedProduct[] = [
  {
    id: 2,
    name: "Classic Canvas Low-Tops",
    price: 89.99,
    imageUrl: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1",
    rating: 4.3,
    reviewCount: 98
  },
  {
    id: 3,
    name: "Suede Desert Boots",
    price: 149.99,
    imageUrl: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0",
    rating: 4.7,
    reviewCount: 63
  },
  {
    id: 4,
    name: "Performance Running Shoes",
    price: 129.99,
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    rating: 4.5,
    reviewCount: 142
  },
  {
    id: 5,
    name: "Leather Formal Oxfords",
    price: 199.99,
    imageUrl: "https://images.unsplash.com/photo-1523979158421-397ada1bc886",
    rating: 4.8,
    reviewCount: 57
  }
]

// Mock commandes data
export const commandesMock = [
  {
    id: 1001,
    date: "2025-06-15",
    total: 320,
    vendeur: "Chinooe Technology (shenzhen) Co., Ltd.",
    status: "closed",
    livraison: "sept. 26",
    articles: [
      {
        id: 1,
        name: "Brand New Spark 20 Pro Original Android iPhone HD+ 5g Smartphone Plus4-core 5g Network 5000mah Android14.0 16GB+1TB Mobile Phone",
        image: TshirtImg,
        details: "Black, 16g, 1TB, UK x 4 articles"
      }
    ]
  },
  {
    id: 1002,
    date: "2025-06-10",
    total: 120,
    vendeur: "Chinooe Technology (shenzhen) Co., Ltd.",
    status: "completed",
    livraison: "sept. 20",
    articles: [
      {
        id: 2,
        name: "Blue Shirt Slim",
        image: TshirtImg2,
        details: "Blue, M, 1 article"
      }
    ]
  }

];
