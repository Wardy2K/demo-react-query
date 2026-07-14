export type Product = {
  id: string;
  title: string;
  category: string;
};

export type ProductQuery = {
  products: Product[];
};
