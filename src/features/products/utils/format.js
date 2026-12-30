const formatter = new Intl.NumberFormat(undefined, {
  style: 'currency',
  currency: import.meta.env.VITE_CURRENCY || 'USD',
});

export const formatPrice = (price) => formatter.format(price);

// Gives each category a stable background colour (.pm-tone-0 to .pm-tone-5).
export function toneClass(category) {
  let sum = 0;
  for (const char of category?.slug ?? '') sum += char.charCodeAt(0);
  return `pm-tone-${sum % 6}`;
}
