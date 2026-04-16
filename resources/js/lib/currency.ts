/** Boutique Canada — dollars canadiens (CAD) */

const cadFormatter = new Intl.NumberFormat('fr-CA', {
  style: 'currency',
  currency: 'CAD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatCad(amount: number): string {
  return cadFormatter.format(amount);
}

/** Livraison gratuite à partir de ce sous-total panier (CAD) */
export const FREE_SHIPPING_THRESHOLD_CAD = 50;

/** Frais de livraison standard si sous le seuil (CAD) */
export const SHIPPING_STANDARD_CAD = 4.99;

/** Autres options affichées au checkout (CAD) */
export const SHIPPING_EXPRESS_CAD = 9.99;
export const SHIPPING_RELAY_CAD = 3.99;

export type ShippingMethod = 'standard' | 'express' | 'relay';

/** Frais de livraison selon le mode (sous-total panier en CAD) */
export function shippingCostCad(subtotal: number, method: ShippingMethod): number {
  if (method === 'express') {
    return SHIPPING_EXPRESS_CAD;
  }
  if (subtotal >= FREE_SHIPPING_THRESHOLD_CAD) {
    return 0;
  }
  if (method === 'relay') {
    return SHIPPING_RELAY_CAD;
  }
  return SHIPPING_STANDARD_CAD;
}
