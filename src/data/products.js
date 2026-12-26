const categories = ["Audio", "Wearables", "Home", "Accessories"];

const names = [
  "Studio Headphones", "Wireless Speaker", "Smart Watch", "Desk Lamp",
  "Mechanical Keyboard", "Travel Mug", "Fitness Band", "Bluetooth Earbuds",
  "Monitor Light", "Everyday Backpack", "Portable Charger", "Desk Mat",
  "Smart Scale", "Noise Cancelling Buds", "Reading Light", "Laptop Stand"
];

const descriptions = [
  "Thoughtfully designed for everyday use, with a clean finish and reliable performance.",
  "A practical everyday essential made with carefully selected materials.",
  "A compact, versatile product that fits naturally into your daily routine."
];

export const products = Array.from({ length: 100 }, (_, index) => {
  const name = names[index % names.length];
  const category = categories[index % categories.length];
  const price = 19 + ((index * 17) % 180);
  return {
    id: index + 1,
    title: `${name} ${Math.floor(index / names.length) + 1}`,
    category,
    price,
    rating: (3.5 + ((index * 7) % 15) / 10).toFixed(1),
    stock: 3 + ((index * 13) % 48),
    image: `https://picsum.photos/seed/perflab-${index + 1}/480/360`,
    description: descriptions[index % descriptions.length],
  };
});

export const categoriesList = ["All", ...categories];
