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
        title: "Islomiy duolar",
        author: "Ma’lumot aniqlanmoqda",
        synopsis: "Qalbga taskin beruvchi duolar jamlangan kitob. Muqovasidagi ma’lumot va nashr tafsilotlarini iBook do‘konidan aniqlashtiring.",
        details: "Nashriyot: Tirilish. Nashr yili, sahifalar soni va narxi bo‘yicha iBook’ga murojaat qiling.",
        authorInfo: "Muallif yoki tuzuvchi haqidagi ma’lumot nashr nusxasidan aniqlanadi.",
        reviewInfo: "Hozircha kitobxonlar izohi kiritilmagan.",
      },
      ru: {
        title: "Исламские молитвы",
        author: "Уточняется",
        synopsis: "Сборник молитв для ежедневного чтения и душевного утешения. Подробности издания можно уточнить у iBook.",
        details: "Издательство: Tirilish. Уточните у iBook год издания, количество страниц и цену.",
        authorInfo: "Имя автора или составителя можно проверить в экземпляре книги; уточните его у iBook.",
        reviewInfo: "Отзывы читателей пока не добавлены.",
      },
      en: {
        title: "Islamic Prayers",
        author: "To be confirmed",
        synopsis: "A collection of prayers for daily reading and spiritual comfort. Ask iBook for details about this edition.",
        details: "Publisher: Tirilish. Ask iBook to confirm the publication year, page count and price.",
        authorInfo: "The author or compiler can be confirmed from the printed edition; please ask iBook.",
        reviewInfo: "Reader reviews have not been added yet.",
      },
    },
  },
  {
    id: "odam-shaxsiyati",
    image: "odam-shaxsiyati.png",
    price: null,
    category: "marifiy",
    publisher: "Tirilish",
    editionYear: null,
    pageCount: null,
    translations: {
      uz: {
        title: "Odam shaxsiyati",
        author: "Ma’lumot aniqlanmoqda",
        synopsis: "Inson shaxsiyati haqida o‘ylashga chorlovchi kitob. Muallif va nashr tafsilotlarini iBook’dan so‘rashingiz mumkin.",
        details: "Nashriyot: Tirilish. Nashr yili, sahifalar soni va narxi bo‘yicha iBook’ga murojaat qiling.",
        authorInfo: "Muallif nomi muqovada aniq ko‘rinmaydi. Tasdiqlangan ma’lumotni iBook do‘konidan oling.",
        reviewInfo: "Hozircha kitobxonlar izohi kiritilmagan.",
      },
      ru: {
        title: "Личность человека",
        author: "Уточняется",
        synopsis: "Книга о человеческой личности, которая побуждает задуматься о характере и внутреннем мире человека. Данные об авторе и издании уточните у iBook.",
        details: "Издательство: Tirilish. Уточните у iBook год издания, количество страниц и цену.",
        authorInfo: "Имя автора неразборчиво на обложке. Запросите подтверждённые сведения у iBook.",
        reviewInfo: "Отзывы читателей пока не добавлены.",
      },
      en: {
        title: "Human Personality",
        author: "To be confirmed",
        synopsis: "A book about human personality that invites readers to reflect on character and inner life. Ask iBook to confirm the author and edition details.",
        details: "Publisher: Tirilish. Ask iBook to confirm the publication year, page count and price.",
        authorInfo: "The author’s name is not legible on the cover. Ask iBook for verified details.",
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
        title: "O‘lik uydan maktublar",
        author: "Fyodor Dostoyevskiy",
        synopsis: "Fyodor Dostoyevskiyning Sibir surgunidagi kechinmalaridan ilhomlangan asar. Unda mahkumlar hayoti va inson xarakteri tasvirlanadi.",
        details: "Asar rus adabiyotining muhim xotira-romanlaridan sanaladi. Ushbu nashrning tarjimoni, yili va sahifalar sonini iBook’dan aniqlashtiring.",
        authorInfo: "Fyodor Dostoyevskiy — rus adibi, “Jinoyat va jazo” hamda “Aka-uka Karamazovlar” romanlari muallifi.",
        reviewInfo: "Hozircha kitobxonlar izohi kiritilmagan.",
      },
      ru: {
        title: "Записки из Мёртвого дома",
        author: "Фёдор Достоевский",
        synopsis: "Произведение Фёдора Достоевского, основанное на его впечатлениях о сибирской ссылке. В книге показаны жизнь каторжников и человеческие характеры.",
        details: "Это одно из значимых произведений русской литературы о жизни в ссылке. Уточните у iBook переводчика, год издания и количество страниц этого издания.",
        authorInfo: "Фёдор Достоевский — русский писатель, автор романов «Преступление и наказание» и «Братья Карамазовы».",
        reviewInfo: "Отзывы читателей пока не добавлены.",
      },
      en: {
        title: "The House of the Dead",
        author: "Fyodor Dostoevsky",
        synopsis: "Inspired by Fyodor Dostoevsky’s experience of Siberian exile, this work portrays the lives of prisoners and the range of human character.",
        details: "A major work of Russian literature about life in exile. Ask iBook to confirm the translator, publication year and page count of this edition.",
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
