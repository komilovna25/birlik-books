export type IbookCategory = "badiiy" | "marifiy";

export type IbookBook = {
  id: string;
  title: string;
  author: string;
  image: string;
  price: number | null;
  category: IbookCategory;
  publisher: string;
  editionYear: string;
  pageCount: string;
  subtitle?: string;
  synopsis: string;
  details: string;
  authorInfo: string;
  reviewInfo: string;
};

export const ibookCatalog: IbookBook[] = [
  {
    id: "islomiy-duolar",
    title: "Islomiy duolar",
    author: "Ma’lumot aniqlanmoqda",
    image: "islomiy-duolar.png",
    price: null,
    category: "marifiy",
    publisher: "Tirilish",
    editionYear: "Ma’lumot so‘raladi",
    pageCount: "Ma’lumot so‘raladi",
    synopsis: "Qalbga taskin beruvchi duolar jamlangan kitob. Muqovasidagi ma’lumot va nashr tafsilotlarini iBook do‘konidan aniqlashtiring.",
    details: "Nashriyot: Tirilish. Nashr yili, sahifalar soni va narxi bo‘yicha iBook’ga murojaat qiling.",
    authorInfo: "Muallif yoki tuzuvchi haqidagi ma’lumot nashr nusxasidan aniqlanadi.",
    reviewInfo: "Hozircha kitobxonlar izohi kiritilmagan.",
  },
  {
    id: "odam-shaxsiyati",
    title: "Odam shaxsiyati",
    author: "Ma’lumot aniqlanmoqda",
    image: "odam-shaxsiyati.png",
    price: null,
    category: "marifiy",
    publisher: "Tirilish",
    editionYear: "Ma’lumot so‘raladi",
    pageCount: "Ma’lumot so‘raladi",
    synopsis: "Inson shaxsiyati haqida o‘ylashga chorlovchi kitob. Muallif va nashr tafsilotlarini iBook’dan so‘rashingiz mumkin.",
    details: "Nashriyot: Tirilish. Nashr yili, sahifalar soni va narxi bo‘yicha iBook’ga murojaat qiling.",
    authorInfo: "Muallif nomi suratdagi muqovada aniq ko‘rinmaydi. Tasdiqlangan ma’lumotni iBook do‘konidan oling.",
    reviewInfo: "Hozircha kitobxonlar izohi kiritilmagan.",
  },
  {
    id: "buyuklarning-sifatlari",
    title: "Buyuklarning sifatlari",
    author: "Nasiriddin Tusiy",
    image: "buyuklarning-sifatlari.png",
    price: null,
    category: "marifiy",
    publisher: "Tirilish",
    editionYear: "Ma’lumot so‘raladi",
    pageCount: "Ma’lumot so‘raladi",
    synopsis: "Nasiriddin Tusiyning axloq, fazilat va inson tarbiyasiga oid qarashlari jamlangan asar.",
    details: "Nashriyot: Tirilish. Nashr yili, sahifalar soni va narxi bo‘yicha iBook’ga murojaat qiling.",
    authorInfo: "Nasiriddin Tusiy — XIII asrda yashab ijod qilgan fors olimi va mutafakkiri.",
    reviewInfo: "Hozircha kitobxonlar izohi kiritilmagan.",
  },
  {
    id: "olik-uydan-maktublar",
    title: "O‘lik uydan maktublar",
    author: "Fyodor Dostoyevskiy",
    image: "olik-uydan-maktublar.png",
    price: null,
    category: "badiiy",
    publisher: "Tirilish",
    editionYear: "Ma’lumot so‘raladi",
    pageCount: "Ma’lumot so‘raladi",
    synopsis: "Fyodor Dostoyevskiyning Sibir surgunidagi kechinmalaridan ilhomlangan asar. Unda mahkumlar hayoti va inson xarakteri tasvirlanadi.",
    details: "Asar rus adabiyotining muhim xotira-romanlaridan sanaladi. Ushbu nashrning tarjimoni, yili va sahifalar sonini iBook’dan aniqlashtiring.",
    authorInfo: "Fyodor Dostoyevskiy — rus adibi, “Jinoyat va jazo” hamda “Aka-uka Karamazovlar” romanlari muallifi.",
    reviewInfo: "Hozircha kitobxonlar izohi kiritilmagan.",
  },
  {
    id: "osmir",
    title: "O‘smir",
    author: "Fyodor Dostoyevskiy",
    image: "osmir.png",
    price: null,
    category: "badiiy",
    publisher: "Tirilish",
    editionYear: "Ma’lumot so‘raladi",
    pageCount: "Ma’lumot so‘raladi",
    subtitle: "Men kim bo‘lishimni o‘zim hal qilaman.",
    synopsis: "Arkadiy Dolgorukiy o‘zligini anglashga va hayotda o‘z yo‘lini topishga intiladi. Dostoyevskiy romani ulg‘ayish, orzular va insoniy munosabatlar haqida.",
    details: "Ushbu nashr Tirilish muqovasi bilan taqdim etilgan. Tarjima, nashr yili, sahifalar soni va narxini iBook’dan aniqlashtiring.",
    authorInfo: "Fyodor Dostoyevskiy — rus adibi. “O‘smir” uning yirik romanlaridan biri.",
    reviewInfo: "Hozircha kitobxonlar izohi kiritilmagan.",
  },
];
