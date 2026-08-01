export interface Product {
  id: number;
  title: string;
  category: "perempuan" | "lakilaki" | "couple";
  price: number;
  image: string;
  shopee: string;
}

export const products: Product[] = [
  {
    id: 1,
    title: "Setelan Anak Perempuan",
    category: "perempuan",
    price: 89000,
    image: "/images/products/perempuan-1.jpg",
    shopee: "#",
  },
  {
    id: 2,
    title: "Setelan Anak Laki-laki",
    category: "lakilaki",
    price: 89000,
    image: "/images/products/lakilaki-1.jpg",
    shopee: "#",
  },
  {
    id: 3,
    title: "Setelan Couple",
    category: "couple",
    price: 129000,
    image: "/images/products/couple-1.jpg",
    shopee: "#",
  },
];