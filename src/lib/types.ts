export type Category = {
  id: string;
  name: string;
  emoji: string;
};

export type Product = {
  id: string;
  name: string;
  categoryId: string;
  price: number;
  unit: string;
  image: string;
  description: string;
};
