import type { Language } from "@/data/ibook-copy";

export const ibookExtraCopy: Record<Language, {
  allBooks: string;
  fiction: string;
  educational: string;
  priceInquiry: string;
  pricePending: string;
  askStore: string;
  viewBook: string;
  currency: string;
  publisher: string;
  followersCount: string;
  bookCover: string;
  featuredBookCover: string;
  instagramPostLabel: string;
  shopLocations: string;
  locationChilonzor: string;
  locationChorsu: string;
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
    currency: "so‘m",
    publisher: "Nashriyot",
    followersCount: "150 ming kuzatuvchi",
    bookCover: "kitob muqovasi",
    featuredBookCover: "O‘smir romanining Tirilish nashriyotidagi muqovasi",
    instagramPostLabel: "Kitob tavsiyasi",
    shopLocations: "Do‘konlarimiz manzillari",
    locationChilonzor: "Chilonzor, Shuhrat chorrahasi",
    locationChorsu: "Chorsu, Toshkent kitob markazi",
    newsKicker: "IBOOK YANGILIKLARI",
    newsTitle: "Kitob va do‘kon yangiliklari",
    newsArrivalTitle: "Yangi kitoblar katalogda",
    newsArrivalBody: "O‘smir, Ijobat duolar va yana uchta kitobni katalogdan ko‘ring.",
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
    currency: "сум",
    publisher: "Издательство",
    followersCount: "150 тыс. подписчиков",
    bookCover: "обложка книги",
    featuredBookCover: "Обложка романа «Подросток» издательства Tirilish",
    instagramPostLabel: "Рекомендация книги",
    shopLocations: "Адреса наших магазинов",
    locationChilonzor: "Чиланзар, перекрёсток Шухрат",
    locationChorsu: "Чорсу, книжный центр Ташкента",
    newsKicker: "НОВОСТИ IBOOK",
    newsTitle: "Новости книг и магазина",
    newsArrivalTitle: "Новые книги в каталоге",
    newsArrivalBody: "Посмотрите «Подросток», «Молитвы, получившие ответ» и ещё три книги в каталоге.",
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
    currency: "UZS",
    publisher: "Publisher",
    followersCount: "150K followers",
    bookCover: "book cover",
    featuredBookCover: "Cover of The Adolescent from Tirilish publishing",
    instagramPostLabel: "Book recommendation",
    shopLocations: "Our shop locations",
    locationChilonzor: "Chilonzor, Shuhrat crossroads",
    locationChorsu: "Chorsu, Tashkent Book Centre",
    newsKicker: "IBOOK NEWS",
    newsTitle: "Bookshop updates",
    newsArrivalTitle: "New books in the catalogue",
    newsArrivalBody: "Explore The Adolescent, Answered Prayers and three other books in the catalogue.",
    newsOrderTitle: "Order several books together",
    newsOrderBody: "Add the books you want to the cart, then send one combined order.",
    newsShopsTitle: "Our shop locations",
    newsShopsBody: "Chilonzor — Shuhrat crossroads. Chorsu — Tashkent Book Centre.",
  },
};
