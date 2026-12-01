import type { Language } from "@/data/ibook-copy";

export type IbookCategory = "badiiy" | "marifiy";

export type IbookBookCopy = {
  title: string;
  author: string;
  subtitle?: string;
  synopsis: string;
  details: string;
  authorInfo: string;
  reviewInfo: string;
};

export type IbookBook = {
  id: string;
  image: string;
  price: number | null;
  category: IbookCategory;
  publisher: string;
  editionYear: string | null;
  pageCount: string | null;
  translations: Record<Language, IbookBookCopy>;
};

export const ibookCatalog: IbookBook[] = [
  {
    id: "islomiy-duolar",
    image: "islomiy-duolar.png",
    price: null,
    category: "marifiy",
    publisher: "Tirilish",
    editionYear: null,
    pageCount: null,
    translations: {
      uz: {
        title: "Ijobat duolar",
        author: "Muallif muqovada ko‘rsatilmagan",
        synopsis: "Muqovada “Ijobat duolar” va “365 kun” deb yozilgan. To‘plam muallifi yoki tuzuvchisini iBook do‘konidan aniqlashtiring.",
        details: "Muqovada Tirilish nashri ko‘rsatilgan. Nashr yili, sahifalar soni va narxini do‘kondan so‘rang.",
        authorInfo: "Muallif yoki tuzuvchi nomi taqdim etilgan muqova tasvirida ko‘rinmaydi.",
        reviewInfo: "Hozircha kitobxonlar izohi kiritilmagan.",
      },
      ru: {
        title: "Молитвы, получившие ответ",
        author: "Автор не указан на обложке",
        synopsis: "На обложке указаны название «Ижобат дуолар» и слова «365 кун» («365 дней»). Уточните у iBook автора или составителя сборника.",
        details: "На обложке указано издательство Tirilish. Год издания, количество страниц и цену уточните в магазине.",
        authorInfo: "Имя автора или составителя не видно на предоставленном изображении обложки.",
        reviewInfo: "Отзывы читателей пока не добавлены.",
      },
      en: {
        title: "Answered Prayers",
        author: "Author not shown on the cover",
        synopsis: "The cover title is “Ijobat Duolar”; it also says “365 kun” (“365 days”). Ask iBook to confirm the collection’s author or compiler.",
        details: "The cover identifies Tirilish as the publisher. Ask the shop to confirm the publication year, page count and price.",
        authorInfo: "The author or compiler is not visible in the provided cover image.",
        reviewInfo: "Reader reviews have not been added yet.",
      },
    },
  },
  {
    id: "lider-shaxsiyati",
    image: "odam-shaxsiyati.png",
    price: null,
    category: "marifiy",
    publisher: "Tirilish",
    editionYear: null,
    pageCount: null,
    translations: {
      uz: {
        title: "Lider shaxsiyati",
        author: "Muallif muqovada aniq ko‘rinmaydi",
        synopsis: "Muqovadagi sarlavha — “Lider shaxsiyati”. Muallif va kitob mazmuni haqidagi aniq ma’lumotni iBook’dan so‘rang.",
        details: "Nashriyot: Tirilish. Nashr yili, sahifalar soni va narxi bo‘yicha iBook’ga murojaat qiling.",
        authorInfo: "Muallif nomi muqovada aniq ko‘rinmaydi. Tasdiqlangan ma’lumotni iBook do‘konidan oling.",
        reviewInfo: "Hozircha kitobxonlar izohi kiritilmagan.",
      },
      ru: {
        title: "Личность лидера",
        author: "Автор неразборчив на обложке",
        synopsis: "На обложке указано название «Личность лидера». Содержание книги и данные об авторе уточните у iBook.",
        details: "Издательство: Tirilish. Уточните у iBook год издания, количество страниц и цену.",
        authorInfo: "Имя автора неразборчиво на обложке. Запросите подтверждённые сведения у iBook.",
        reviewInfo: "Отзывы читателей пока не добавлены.",
      },
      en: {
        title: "The Leader’s Personality",
        author: "Author not legible on the cover",
        synopsis: "The cover title is “Lider shaxsiyati” (“The Leader’s Personality”). Ask iBook to confirm the author and the book’s contents.",
        details: "Publisher: Tirilish. Ask iBook to confirm the publication year, page count and price.",
        authorInfo: "The author’s name is not legible in the provided cover image.",
        reviewInfo: "Reader reviews have not been added yet.",
      },
    },
  },
  {
    id: "buyuklarning-sifatlari",
    image: "buyuklarning-sifatlari.png",
    price: null,
    category: "marifiy",
    publisher: "Tirilish",
    editionYear: null,
    pageCount: null,
    translations: {
      uz: {
        title: "Buyuklarning sifatlari",
        author: "Nasiriddin Tusiy",
        synopsis: "Nasiriddin Tusiyning axloq, fazilat va inson tarbiyasiga oid qarashlari jamlangan asar.",
        details: "Nashriyot: Tirilish. Nashr yili, sahifalar soni va narxi bo‘yicha iBook’ga murojaat qiling.",
        authorInfo: "Nasiriddin Tusiy — XIII asrda yashab ijod qilgan fors olimi va mutafakkiri.",
        reviewInfo: "Hozircha kitobxonlar izohi kiritilmagan.",
      },
      ru: {
        title: "Качества великих людей",
        author: "Насир ад-Дин ат-Туси",
        synopsis: "Книга посвящена взглядам Насир ад-Дина ат-Туси на нравственность, добродетели и воспитание человека.",
        details: "Издательство: Tirilish. Уточните у iBook год издания, количество страниц и цену.",
        authorInfo: "Насир ад-Дин ат-Туси — персидский учёный и мыслитель XIII века.",
        reviewInfo: "Отзывы читателей пока не добавлены.",
      },
      en: {
        title: "The Qualities of Great People",
        author: "Nasir al-Din al-Tusi",
        synopsis: "This book presents Nasir al-Din al-Tusi’s reflections on ethics, virtues and human development.",
        details: "Publisher: Tirilish. Ask iBook to confirm the publication year, page count and price.",
        authorInfo: "Nasir al-Din al-Tusi was a Persian scholar and thinker of the 13th century.",
        reviewInfo: "Reader reviews have not been added yet.",
      },
    },
  },
  {
    id: "olik-uydan-maktublar",
    image: "olik-uydan-maktublar.png",
    price: null,
    category: "badiiy",
    publisher: "Tirilish",
    editionYear: null,
    pageCount: null,
    translations: {
      uz: {
        title: "O‘qilmagan maktublar",
        author: "Fyodor Dostoyevskiy",
        synopsis: "Taqdim etilgan muqovada asar Fyodor Dostoyevskiy nomi bilan berilgan. Kitob mazmuni va nashr tafsilotlarini iBook’dan aniqlashtiring.",
        details: "Muqovada Tirilish nashri ko‘rsatilgan. Tarjimon, nashr yili, sahifalar soni va narxini do‘kondan so‘rang.",
        authorInfo: "Fyodor Dostoyevskiy — rus adibi, “Jinoyat va jazo” hamda “Aka-uka Karamazovlar” romanlari muallifi.",
        reviewInfo: "Hozircha kitobxonlar izohi kiritilmagan.",
      },
      ru: {
        title: "Непрочитанные письма",
        author: "Фёдор Достоевский",
        synopsis: "На предоставленной обложке книга указана под именем Фёдора Достоевского. Содержание и сведения об издании уточните у iBook.",
        details: "На обложке указано издательство Tirilish. Переводчика, год издания, количество страниц и цену уточните в магазине.",
        authorInfo: "Фёдор Достоевский — русский писатель, автор романов «Преступление и наказание» и «Братья Карамазовы».",
        reviewInfo: "Отзывы читателей пока не добавлены.",
      },
      en: {
        title: "Unread Letters",
        author: "Fyodor Dostoevsky",
        synopsis: "The provided cover attributes this book to Fyodor Dostoevsky. Ask iBook to confirm the contents and edition details.",
        details: "The cover identifies Tirilish as the publisher. Ask the shop to confirm the translator, publication year, page count and price.",
        authorInfo: "Fyodor Dostoevsky was a Russian novelist and the author of Crime and Punishment and The Brothers Karamazov.",
        reviewInfo: "Reader reviews have not been added yet.",
      },
    },
  },
  {
    id: "osmir",
    image: "osmir.png",
    price: null,
    category: "badiiy",
    publisher: "Tirilish",
    editionYear: null,
    pageCount: null,
    translations: {
      uz: {
        title: "O‘smir",
        author: "Fyodor Dostoyevskiy",
        subtitle: "Men kim bo‘lishimni o‘zim hal qilaman.",
        synopsis: "Arkadiy Dolgorukiy o‘zligini anglashga va hayotda o‘z yo‘lini topishga intiladi. Dostoyevskiy romani ulg‘ayish, orzular va insoniy munosabatlar haqida.",
        details: "Ushbu nashr Tirilish muqovasi bilan taqdim etilgan. Tarjima, nashr yili, sahifalar soni va narxini iBook’dan aniqlashtiring.",
        authorInfo: "Fyodor Dostoyevskiy — rus adibi. “O‘smir” uning yirik romanlaridan biri.",
        reviewInfo: "Hozircha kitobxonlar izohi kiritilmagan.",
      },
      ru: {
        title: "Подросток",
        author: "Фёдор Достоевский",
        subtitle: "Я сам решаю, кем мне стать.",
        synopsis: "Аркадий Долгорукий пытается понять себя и найти собственный путь. Роман Достоевского рассказывает о взрослении, мечтах и человеческих отношениях.",
        details: "Это издание выпущено под обложкой Tirilish. Уточните у iBook перевод, год издания, количество страниц и цену.",
        authorInfo: "Фёдор Достоевский — русский писатель. «Подросток» — один из его крупных романов.",
        reviewInfo: "Отзывы читателей пока не добавлены.",
      },
      en: {
        title: "The Adolescent",
        author: "Fyodor Dostoevsky",
        subtitle: "I decide who I will become.",
        synopsis: "Arkady Dolgoruky struggles to understand himself and find his own path. Dostoevsky’s novel explores growing up, ambition and human relationships.",
        details: "This edition is presented under the Tirilish imprint. Ask iBook to confirm the translator, publication year, page count and price.",
        authorInfo: "Fyodor Dostoevsky was a Russian writer. The Adolescent is one of his major novels.",
        reviewInfo: "Reader reviews have not been added yet.",
      },
    },
  },
];
