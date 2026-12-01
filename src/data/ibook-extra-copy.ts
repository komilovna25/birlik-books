import type { Language } from "@/data/ibook-copy";

export const ibookExtraCopy: Record<Language, {
  allBooks: string;
  fiction: string;
  educational: string;
  priceInquiry: string;
  pricePending: string;
  askStore: string;
  viewBook: string;
  publisher: string;
  newsKicker: string;
  newsTitle: string;
  newsArrivalTitle: string;
  newsArrivalBody: string;
  newsOrderTitle: string;
  newsOrderBody: string;
  newsShopsTitle: string;
  newsShopsBody: string;
}> = {
  uz: {
    allBooks: "Barcha kitoblar",
    fiction: "Badiiy adabiyot",
    educational: "Ma’rifiy kitoblar",
    priceInquiry: "Narxini so‘rang",
    pricePending: "Narxi buyurtmada aniqlanadi",
    askStore: "Do‘kondan so‘rang",
    viewBook: "Ma’lumotlarini ko‘rish",
    publisher: "Nashriyot",
    newsKicker: "IBOOK YANGILIKLARI",
    newsTitle: "Kitob va do‘kon yangiliklari",
    newsArrivalTitle: "Yangi kitoblar katalogda",
    newsArrivalBody: "O‘smir, Islomiy duolar va yana uchta yangi kitobni ko‘rib chiqing.",
    newsOrderTitle: "Bir nechta kitobni birga buyurtma qiling",
    newsOrderBody: "Kerakli kitoblarni savatga qo‘shing. Buyurtmani savatdan bitta xabarda yuborasiz.",
    newsShopsTitle: "Do‘konlarimiz manzili",
    newsShopsBody: "Chilonzor — Shuhrat chorrahasi. Chorsu — Toshkent kitob markazi.",
  },
  ru: {
    allBooks: "Все книги",
    fiction: "Художественная литература",
    educational: "Познавательные книги",
    priceInquiry: "Уточнить цену",
    pricePending: "Цена уточняется при заказе",
    askStore: "Спросите в магазине",
    viewBook: "Посмотреть книгу",
    publisher: "Издательство",
    newsKicker: "НОВОСТИ IBOOK",
    newsTitle: "Новости книг и магазина",
    newsArrivalTitle: "Новые книги в каталоге",
    newsArrivalBody: "Посмотрите «Подросток», «Исламские молитвы» и ещё три новые книги.",
    newsOrderTitle: "Закажите несколько книг вместе",
    newsOrderBody: "Добавьте нужные книги в корзину и отправьте заказ одним сообщением.",
    newsShopsTitle: "Адреса наших магазинов",
    newsShopsBody: "Чиланзар — перекрёсток Шухрат. Чорсу — книжный центр Ташкента.",
  },
  en: {
    allBooks: "All books",
    fiction: "Fiction",
    educational: "Educational",
    priceInquiry: "Ask for price",
    pricePending: "Price confirmed with the order",
    askStore: "Ask the shop",
    viewBook: "View book details",
    publisher: "Publisher",
    newsKicker: "IBOOK NEWS",
    newsTitle: "Bookshop updates",
    newsArrivalTitle: "New books in the catalogue",
    newsArrivalBody: "Explore The Adolescent, Islamic Prayers and three other new books.",
    newsOrderTitle: "Order several books together",
    newsOrderBody: "Add the books you want to the cart, then send one combined order.",
    newsShopsTitle: "Our shop locations",
    newsShopsBody: "Chilonzor — Shuhrat crossroads. Chorsu — Tashkent Book Centre.",
  },
};
