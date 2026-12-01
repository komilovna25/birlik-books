import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Language = "uz" | "en" | "ru";

export interface StoreBook {
  id: string;
  title: Record<Language, string>;
  author: string;
  category: string;
  price: number;
  rating: string;
  cover: string;
  badge?: Record<Language, string>;
}

interface CartItem {
  book: StoreBook;
  quantity: number;
}

interface StoreContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  cart: CartItem[];
  cartCount: number;
  addToCart: (book: StoreBook) => void;
  removeFromCart: (bookId: string) => void;
  clearCart: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window === "undefined") return "uz";
    const saved = window.localStorage.getItem("birlik-language");
    return saved === "en" || saved === "ru" ? saved : "uz";
  });
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    window.localStorage.setItem("birlik-language", language);
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo<StoreContextValue>(() => ({
    language,
    setLanguage: setLanguageState,
    cart,
    cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
    removeFromCart: (bookId) => setCart((current) => current.filter((item) => item.book.id !== bookId)),
    clearCart: () => setCart([]),
    addToCart: (book) => setCart((current) => {
      const existing = current.find((item) => item.book.id === book.id);
      if (existing) {
        return current.map((item) => item.book.id === book.id
          ? { ...item, quantity: Math.min(item.quantity + 1, 20) }
          : item);
      }
      return [...current, { book, quantity: 1 }];
    }),
  }), [language, cart]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used inside StoreProvider");
  return context;
}

export const storeCopy = {
  uz: {
    promo: "Toshkent bo‘ylab yetkazib berish bepul · 300 000 so‘mdan boshlab",
    nav: ["Kitoblar", "Yangi kelganlar", "Biz haqimizda"],
    catalogLink: "Katalog",
    cart: "Savat",
    remove: "O‘chirish",
    cartEmpty: "Savatingiz hozircha bo‘sh.",
    cartTotal: "Jami",
    heroTag: "BIRLIK KITOBLAR DO‘KONI",
    heroTitle: "Har sahifada — yangi bir olam.",
    heroBody: "Sevimli asarlaringiz, yangi kashfiyotlar va siz bilan qoladigan hikoyalar — barchasi bir joyda.",
    heroCta: "Kitoblarni ko‘rish",
    heroNote: "O‘qish zavqi shu yerdan boshlanadi",
    picks: "Hafta tanlovi",
    genresEyebrow: "O‘zingizga mosini toping",
    genresTitle: "Kayfiyatingizga mos janr",
    all: "Barcha kitoblar",
    genreNames: { classics: "O‘zbek adabiyoti", fiction: "Badiiy adabiyot", psychology: "Psixologiya", business: "Biznes", children: "Bolalar uchun", history: "Tarix" },
    catalogEyebrow: "Kitob javonimizdan",
    catalogTitle: "Ko‘p o‘qilayotganlar",
    resultCount: "ta kitob",
    searchPlaceholder: "Kitob yoki muallifni qidiring...",
    add: "Savatga",
    added: "Savatga qo‘shildi",
    noResults: "Bu qidiruv bo‘yicha kitob topilmadi.",
    newBadge: "Yangi",
    bestBadge: "Ko‘p o‘qilgan",
    whyEyebrow: "Nega Birlik?",
    whyTitle: "Yaxshi kitob — yaxshi hamroh.",
    whyBody: "Har bir kitobni mehr bilan tanlaymiz. Sizga esa faqat varaqlarni ochish qoladi.",
    promiseOne: "Saralangan nashrlar",
    promiseOneBody: "Sifatli va mazmunli kitoblar to‘plami",
    promiseTwo: "Tez yetkazib berish",
    promiseTwoBody: "Buyurtmangizni eshigingizgacha olib boramiz",
    promiseThree: "Sovg‘aga tayyor",
    promiseThreeBody: "Yaqinlaringiz uchun chiroyli qadoqlash",
    orderEyebrow: "SAVATDAN BUYURTMAGACHA",
    orderTitle: "Kitoblaringizni shu yerdan buyurtma qiling.",
    orderBody: "Kitoblarni tanlang, aloqa ma’lumotlarini qoldiring — buyurtmangizni tezda tasdiqlaymiz.",
    orderItems: "Tanlangan kitoblar",
    orderEmptyCart: "Avval katalogdan kitob tanlab, savatga qo‘shing.",
    orderName: "Ism-familiya",
    orderNamePlaceholder: "Ismingizni kiriting",
    orderPhone: "Telefon raqam",
    orderPhonePlaceholder: "+998 __ ___ __ __",
    orderAddress: "Yetkazib berish manzili",
    orderAddressPlaceholder: "Tuman, ko‘cha, uy",
    orderNote: "Izoh (ixtiyoriy)",
    orderNotePlaceholder: "Buyurtma bo‘yicha qo‘shimcha ma’lumot",
    placeOrder: "Buyurtma berish",
    orderSending: "Yuborilmoqda...",
    orderSuccess: "Buyurtmangiz qabul qilindi. Tez orada siz bilan bog‘lanamiz.",
    orderError: "Buyurtmani yuborib bo‘lmadi. Qayta urinib ko‘ring.",
    orderNotConfigured: "Buyurtma xabarlarini yuborish kanali mijoz bilan kelishilgach ulanadi.",
    footerAbout: "O‘qish madaniyatini birgalikda yuksaltiramiz.",
    footerLinks: "Havolalar",
    footerSupport: "Yordam",
    delivery: "Yetkazib berish",
    contact: "Bog‘lanish",
    copyright: "Barcha huquqlar himoyalangan.",
    savedToast: "Savatga qo‘shildi",
    freeDelivery: "300 000 so‘mdan yetkazib berish bepul",
    favorite: "Sevimlilarga qo‘shish",
    currency: "so‘m",
  },
  en: {
    promo: "Free delivery across Tashkent · on orders over 300,000 UZS",
    nav: ["Books", "New arrivals", "About us"],
    catalogLink: "Browse books",
    cart: "Bag",
    remove: "Remove",
    cartEmpty: "Your bag is empty for now.",
    cartTotal: "Subtotal",
    heroTag: "BIRLIK BOOKSTORE",
    heroTitle: "A whole new world on every page.",
    heroBody: "Beloved classics, new discoveries, and stories that stay with you — all in one place.",
    heroCta: "Explore books",
    heroNote: "The joy of reading starts here",
    picks: "Editor's pick",
    genresEyebrow: "Find your next read",
    genresTitle: "A genre for every mood",
    all: "All books",
    genreNames: { classics: "Uzbek literature", fiction: "Fiction", psychology: "Psychology", business: "Business", children: "For children", history: "History" },
    catalogEyebrow: "From our shelves",
    catalogTitle: "Readers are loving",
    resultCount: "books",
    searchPlaceholder: "Search books or authors...",
    add: "Add to bag",
    added: "Added to your bag",
    noResults: "No books found for this search.",
    newBadge: "New",
    bestBadge: "Bestseller",
    whyEyebrow: "Why Birlik?",
    whyTitle: "A good book is good company.",
    whyBody: "We choose every title with care. All you have to do is turn the page.",
    promiseOne: "Thoughtfully chosen",
    promiseOneBody: "A collection of meaningful, quality books",
    promiseTwo: "Quick delivery",
    promiseTwoBody: "We bring your order right to your door",
    promiseThree: "Gift-ready",
    promiseThreeBody: "Beautiful wrapping for someone you love",
    orderEyebrow: "FROM YOUR BAG TO YOUR DOOR",
    orderTitle: "Place your book order right here.",
    orderBody: "Choose your books and leave your contact details — we’ll confirm your order shortly.",
    orderItems: "Your selected books",
    orderEmptyCart: "Choose a book from the catalog and add it to your bag first.",
    orderName: "Full name",
    orderNamePlaceholder: "Enter your name",
    orderPhone: "Phone number",
    orderPhonePlaceholder: "+998 __ ___ __ __",
    orderAddress: "Delivery address",
    orderAddressPlaceholder: "District, street, house",
    orderNote: "Note (optional)",
    orderNotePlaceholder: "Anything we should know about your order",
    placeOrder: "Place order",
    orderSending: "Sending...",
    orderSuccess: "Your order is in. We’ll be in touch shortly.",
    orderError: "We couldn’t send your order. Please try again.",
    orderNotConfigured: "Order notifications will be connected after the delivery channel is agreed with the client.",
    footerAbout: "Growing a love of reading, together.",
    footerLinks: "Explore",
    footerSupport: "Support",
    delivery: "Delivery",
    contact: "Contact us",
    copyright: "All rights reserved.",
    savedToast: "Added to your bag",
    freeDelivery: "Free delivery from 300,000 UZS",
    favorite: "Add to favorites",
    currency: "UZS",
  },
  ru: {
    promo: "Бесплатная доставка по Ташкенту · при заказе от 300 000 сум",
    nav: ["Книги", "Новинки", "О нас"],
    catalogLink: "Каталог",
    cart: "Корзина",
    remove: "Удалить",
    cartEmpty: "Ваша корзина пока пуста.",
    cartTotal: "Итого",
    heroTag: "КНИЖНЫЙ МАГАЗИН BIRLIK",
    heroTitle: "На каждой странице — новый мир.",
    heroBody: "Любимая классика, новые открытия и истории, которые остаются с вами — всё в одном месте.",
    heroCta: "Смотреть книги",
    heroNote: "Радость чтения начинается здесь",
    picks: "Выбор недели",
    genresEyebrow: "Найдите свою книгу",
    genresTitle: "Жанр под любое настроение",
    all: "Все книги",
    genreNames: { classics: "Узбекская литература", fiction: "Художественная литература", psychology: "Психология", business: "Бизнес", children: "Для детей", history: "История" },
    catalogEyebrow: "На наших полках",
    catalogTitle: "Выбор читателей",
    resultCount: "книг",
    searchPlaceholder: "Найти книгу или автора...",
    add: "В корзину",
    added: "Добавлено в корзину",
    noResults: "По вашему запросу книги не найдены.",
    newBadge: "Новинка",
    bestBadge: "Бестселлер",
    whyEyebrow: "Почему Birlik?",
    whyTitle: "Хорошая книга — добрый спутник.",
    whyBody: "Мы бережно выбираем каждую книгу. Вам остаётся только открыть её.",
    promiseOne: "Тщательная подборка",
    promiseOneBody: "Качественные и содержательные книги",
    promiseTwo: "Быстрая доставка",
    promiseTwoBody: "Доставим ваш заказ прямо к двери",
    promiseThree: "Готово к подарку",
    promiseThreeBody: "Красиво упакуем для ваших близких",
    orderEyebrow: "ОТ КОРЗИНЫ ДО ВАШЕЙ ДВЕРИ",
    orderTitle: "Оформите заказ на книги прямо здесь.",
    orderBody: "Выберите книги и оставьте контакты — скоро мы подтвердим ваш заказ.",
    orderItems: "Выбранные книги",
    orderEmptyCart: "Сначала выберите книгу в каталоге и добавьте её в корзину.",
    orderName: "Имя и фамилия",
    orderNamePlaceholder: "Введите ваше имя",
    orderPhone: "Номер телефона",
    orderPhonePlaceholder: "+998 __ ___ __ __",
    orderAddress: "Адрес доставки",
    orderAddressPlaceholder: "Район, улица, дом",
    orderNote: "Комментарий (необязательно)",
    orderNotePlaceholder: "Дополнительная информация к заказу",
    placeOrder: "Оформить заказ",
    orderSending: "Отправляем...",
    orderSuccess: "Заказ принят. Скоро мы с вами свяжемся.",
    orderError: "Не удалось отправить заказ. Попробуйте ещё раз.",
    orderNotConfigured: "Канал уведомлений о заказах подключим после согласования с клиентом.",
    footerAbout: "Вместе развиваем культуру чтения.",
    footerLinks: "Разделы",
    footerSupport: "Помощь",
    delivery: "Доставка",
    contact: "Контакты",
    copyright: "Все права защищены.",
    savedToast: "Добавлено в корзину",
    freeDelivery: "Бесплатная доставка от 300 000 сум",
    favorite: "В избранное",
    currency: "сум",
  },
} as const;

export function useStoreCopy() {
  const { language } = useStore();
  return { language, copy: storeCopy[language] };
}
