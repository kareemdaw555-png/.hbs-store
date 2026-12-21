export type Product = {
  id: number;
  name: string;
  oldPrice: number;
  price: number;
  category: string;
  image: string;
  colors: string[];
  sizes: string[];
};

export const products: Product[] = [
  {
    id: 1,
    name: "HBS Gray Hoodie",
    oldPrice: 899,
    price: 699,
    category: "Hoodies",
    image: "/Hoodie.gray.png",
    colors: ["Gray"],
    sizes: ["M", "L", "XL", "2XL"],
  },
  {
    id: 2,
    name: "HBS dark gray Hoodie",
    oldPrice: 899,
    price: 699,
    category: "Hoodies",
    image: "/Hoodie.hadydy.png",
    colors: ["dark gray"],
    sizes: ["M", "L", "XL", "2XL"],
  },
  {
    id: 3,
    name: "HBS Olive Hoodie",
    oldPrice: 899,
    price: 699,
    category: "Hoodies",
    image: "/Hoodie.zeti.png",
    colors: ["Olive"],
    sizes: ["M", "L", "XL", "2XL"],
  },
  {
    id: 4,
    name: "HBS Black Pants",
    oldPrice: 799,
    price: 599,
    category: "Pants",
    image: "/Pants.black.png",
    colors: ["Black"],
    sizes: ["M", "L", "XL", "2XL"],
  },
  {
    id: 5,
    name: "HBS Brown Pants",
    oldPrice: 799,
    price: 599,
    category: "Pants",
    image: "/Pants.bony.png",
    colors: ["Brown"],
    sizes: ["M", "L", "XL", "2XL"],
  },
];

export function getProductById(id: number): Product | undefined {
  return products.find((product) => product.id === id);
}
