// export const products = [
//   {
//     id: 1,
//     title: "Classic White Sneakers",
//     category: "Footwear",
//     price: 59.99,
//     rating: 4.5,
//     image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
//   },
//   {
//     id: 2,
//     title: "Premium Wrist Watch",
//     category: "Accessories",
//     price: 89.99,
//     rating: 4.8,
//     image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
//   },
//   {
//     id: 3,
//     title: "Modern Backpack",
//     category: "Bags",
//     price: 45.99,
//     rating: 4.3,
//     image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
//   },
//   {
//     id: 4,
//     title: "Classic Sunglasses",
//     category: "Accessories",
//     price: 29.99,
//     rating: 4.6,
//     image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
//   },
// ];
const API_URL = "https://dummyjson.com/products?limit=20";
export const getProducts = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }
  const data = await response.json();
  return data.products;
};
