import type { StoreBook } from "@/lib/store-context";

export const BOOKS: StoreBook[] = [
  {
    id: "otkan-kunlar",
    title: { uz: "O‘tkan kunlar", en: "Bygone Days", ru: "Минувшие дни" },
    author: "Abdulla Qodiriy",
    category: "classics",
    price: 68000,
    rating: "4.9",
    cover: "sunset",
    badge: { uz: "Ko‘p o‘qilgan", en: "Bestseller", ru: "Бестселлер" },
  },
  {
    id: "atomic-habits",
    title: { uz: "Atom odatlar", en: "Atomic Habits", ru: "Атомные привычки" },
    author: "James Clear",
    category: "psychology",
    price: 89000,
    rating: "4.8",
    cover: "mint",
    badge: { uz: "Bestseller", en: "Bestseller", ru: "Бестселлер" },
  },
  {
    id: "alchemist",
    title: { uz: "Alkimyogar", en: "The Alchemist", ru: "Алхимик" },
    author: "Paulo Coelho",
    category: "fiction",
    price: 59000,
    rating: "4.9",
    cover: "cobalt",
  },
  {
    id: "mehrobdan-chayon",
    title: { uz: "Mehrobdan chayon", en: "The Scorpion from the Altar", ru: "Скорпион из михраба" },
    author: "Abdulla Qodiriy",
    category: "classics",
    price: 62000,
    rating: "4.9",
    cover: "rust",
    badge: { uz: "Yangi nashr", en: "New edition", ru: "Новое издание" },
  },
  {
    id: "little-prince",
    title: { uz: "Kichkina shahzoda", en: "The Little Prince", ru: "Маленький принц" },
    author: "Antoine de Saint-Exupéry",
    category: "children",
    price: 54000,
    rating: "5.0",
    cover: "lavender",
  },
  {
    id: "ikki-eshik-orasi",
    title: { uz: "Ikki eshik orasi", en: "Between Two Doors", ru: "Между двух дверей" },
    author: "O‘tkir Hoshimov",
    category: "fiction",
    price: 72000,
    rating: "4.9",
    cover: "olive",
  },
  {
    id: "rich-dad-poor-dad",
    title: { uz: "Boy ota, kambag‘al ota", en: "Rich Dad Poor Dad", ru: "Богатый папа, бедный папа" },
    author: "Robert T. Kiyosaki",
    category: "business",
    price: 78000,
    rating: "4.8",
    cover: "cobalt",
    badge: { uz: "Yangi kelgan", en: "New arrival", ru: "Новинка" },
  },
  {
    id: "sapiens",
    title: { uz: "Sapiens: qisqacha tarix", en: "Sapiens: A Brief History", ru: "Sapiens: Краткая история" },
    author: "Yuval Noah Harari",
    category: "history",
    price: 112000,
    rating: "4.9",
    cover: "olive",
  },
];

export function formatSom(price: number, currency = "so‘m") {
  return `${new Intl.NumberFormat("uz-UZ").format(price)} ${currency}`;
}
