// Números de exemplo. Substitua pelos números reais da loja (formato: DDI+DDD+número, apenas dígitos).
export const whatsappContacts = [
  { label: "Wellington", phone: "5575998524833" },
  { label: "Amilton", phone: "5511888888888" },
] as const;

export function whatsappLink(phone: string, message = "Olá! Vi o catálogo da L&L e gostaria de fazer um pedido.") {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
