
export type Product = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  compareAtPrice: number | null;
  imageUrl: string | null;
  stock: number;
  featured: boolean;
  status: "DRAFT" | "ACTIVE" | "ARCHIVED";
  categoryId: number;
  category: {
    name: string;
    slug: string;
  };
};
