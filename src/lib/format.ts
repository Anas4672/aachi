export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildTelHref(e164Phone: string): string {
  const cleaned = e164Phone.replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}

export function buildWhatsAppHref(
  e164Digits: string,
  message: string,
): string {
  const digitsOnly = e164Digits.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digitsOnly}?text=${encoded}`;
}

export function buildDishWhatsAppMessage(
  restaurantName: string,
  dishName: string,
): string {
  return `Hello ${restaurantName}! I would like to check today's availability and price for ${dishName}.`;
}
