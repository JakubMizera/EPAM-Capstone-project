export function formatPrice(price: number): string {
  return `$${price}`;
}

export function capitalizeFirstLetter(value: string): string {
  if (!value) {
    return "";
  }

  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function getRatingStars(rating: number, maxRating = 5): string {
  let stars = "";

  for (let i = 1; i <= maxRating; i += 1) {
    stars += i <= rating ? "★" : "☆";
  }

  return stars;
}
