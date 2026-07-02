import type { Category, Product } from "./types";

// TODO: substituir nomes, preços, descrições e categorias reais de cada produto.
export const categories: Category[] = [];

const TOTAL_PRODUCTS = 29;

export const products: Product[] = Array.from(
  { length: TOTAL_PRODUCTS },
  (_, index) => {
    const number = index + 1;
    return {
      id: `produto-${number}`,
      name: `Produto ${number}`,
      categoryId: "geral",
      price: 0,
      unit: "unid",
      image: `/catalogo/${number}.png`,
      description: "Descrição do produto em breve.",
    };
  },
);
