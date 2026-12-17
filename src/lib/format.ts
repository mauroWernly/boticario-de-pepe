/** Precio en pesos argentinos con el formato de la tienda: $10.000 */
export function formatARS(value: number): string {
  const amount = new Intl.NumberFormat("es-AR", {
    maximumFractionDigits: 0,
  }).format(value);
  return `$${amount}`;
}
