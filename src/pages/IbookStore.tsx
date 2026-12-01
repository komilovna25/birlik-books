import { useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Headphones,
  Instagram,
  MapPin,
  Menu,
  Search,
  X,
} from "lucide-react";
import "@/styles/ibook.css";

type Book = {
  id: string;
  title: string;
  author: string;
  category: string;
  cover: string;
  note: string;
  type: string;
};

const books: Book[] = [
  {
    id: "qonuniyatlar",
    title: "Bandalar hayotida ilohiy qonuniyatlar",
    author: "iBook tavsiyasi",
    category: "Ma’rifiy",
    cover: "cover-olive",
    note: "Hayot, niyat va inson qalbi haqida o‘ylashga chorlaydigan asar.",
    type: "Tavsiya etiladi",
  },
  {
    id: "utkan-kunlar",
    title: "O‘tkan kunlar",
    author: "Abdulla Qodiriy",
    category: "Badiiy",
    cover: "cover-terracotta",
    note: "O‘zbek adabiyotining sevimli klassik romani.",
    type: "O‘zbek adabiyoti",
  },
  {
    id: "dunyoning-ishlari",
    title: "Dunyoning ishlari",
    author: "O‘tkir Hoshimov",
    category: "Badiiy",
    cover: "cover-blue",
    note: "Mehr, xotira va ona siymosi haqidagi samimiy qissalar.",
    type: "Ko‘p o‘qilgan",
  },
  {
    id: "mehrobdan-chayon",
    title: "Mehrobdan chayon",
    author: "Abdulla Qodiriy",
    category: "Tarixiy",
    cover: "cover-gold",
    note: "Tarixiy muhit va insoniy tuyg‘ularni birlashtirgan roman.",
    type: "Klassika",
  },
  {
    id: "ufq",
    title: "Ufq",
    author: "Said Ahmad",
    category: "Tarixiy",
    cover: "cover-plum",
    note: "O‘zbek xalqining sinovli davrlari va matonati haqida.",
    type: "O‘zbek adabiyoti",
  },
  {
    id: "alkimyogar",
    title: "Alkimyogar",
    author: "Paulo Koelo",
    category: "Badiiy",
    cover: "cover-sand",
    note: "Orzular sari yo‘l va o‘z taqdirini topish haqidagi qissa.",
    type: "Jahon adabiyoti",
  },
];

const categories = ["Barchasi", "Badiiy", "Ma’rifiy", "Tarixiy"];
const instagramUrl = "https://www.instagram.com/ibook.uz/";
const youtubeUrl = "https://youtu.be/xSzR3ebUc5c?si=W3T5KNne8nTToiv9";
const logoUrl = `${import.meta.env.BASE_URL}ibook-logo.jpg`;

export function IbookStore() {
  const [category, setCategory] = useState("Barchasi");
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [copiedLocation, setCopiedLocation] = useState("");

  const filteredBooks = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("uz");
    return books.filter((book) => {
      const matchesCategory = category === "Barchasi" || book.category === category;
      const matchesSearch = !query || `${book.title} ${book.author} ${book.category}`.toLocaleLowerCase("uz").includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const closeMenu = () => setMenuOpen(false);

  const copyAddress = async (label: string, address: string) => {
    try {
      await navigator.clipboard.writeText(address);
      setCopiedLocation(label);
      window.setTimeout(() => setCopiedLocation(""), 1800);
    } catch {
      window.open(`https://maps.google.com/?q=${encodeURIComponent(address)}`, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="ibook-site">
      <div className="ibook-topline">
        <span>Kitoblar fikrlashni o‘zgartiradi.</span>
        <a href={instagramUrl} target="_blank" rel="noreferrer">
          <Instagram size={14} aria-hidden="true" /> Instagram’da 150 ming kuzatuvchi <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>

      <header className="ibook-header">
        <a className="ibook-brand" href="#top" aria-label="iBook bosh sahifa" onClick={closeMenu}>
          <img src={logoUrl} alt="iBook kitob do‘koni logotipi" />
        </a>
        <nav className={menuOpen ? "ibook-nav is-open" : "ibook-nav"} aria-label="Asosiy navigatsiya">
          <a href="#katalog" onClick={closeMenu}>Kitoblar</a>
          <a href="#audio" onClick={closeMenu}>Audiokitoblar</a>
          <a href="#manzillar" onClick={closeMenu}>Do‘konlarimiz</a>
          <a href="#biz-haqimizda" onClick={closeMenu}>Biz haqimizda</a>
        </nav>
        <div className="ibook-header-actions">
          <a className="ibook-instagram-link" href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram profiliga o‘tish">
            <Instagram size={19} aria-hidden="true" />
          </a>
          <a className="ibook-header-cta" href="#manzillar">Manzilni topish <ArrowUpRight size={15} aria-hidden="true" /></a>
          <button className="ibook-menu-button" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Menyuni yopish" : "Menyuni ochish"} aria-expanded={menuOpen}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="ibook-hero ibook-wrap">
          <div className="ibook-hero-copy">
            <p className="ibook-eyebrow"><span className="eyebrow-line" /> Toshkentdagi kitob do‘koni</p>
            <h1>Har bir kitobda <em>yangi bir olam.</em></h1>
            <p className="ibook-hero-description">O‘zingiz izlagan asarni toping, yangi fikrlar bilan tanishing. Bizning kitoblar fikrlashni o‘zgartiradi.</p>
            <div className="ibook-hero-actions">
              <a className="ibook-button ibook-button-dark" href="#katalog">Kitoblarni ko‘rish <ArrowRight size={17} aria-hidden="true" /></a>
              <a className="ibook-button ibook-button-light" href="#audio"><Headphones size={17} aria-hidden="true" /> Audiokitob tinglash</a>
            </div>
            <div className="ibook-hero-social-proof">
              <div className="social-stacked-avatars" aria-hidden="true"><span>i</span><span>B</span><span>+</span></div>
              <p><strong>150 mingdan ortiq</strong><br />kitobsevar iBook bilan</p>
            </div>
          </div>

          <div className="ibook-hero-art" aria-label="iBook tavsiya qilgan kitob">
            <div className="hero-art-orbit orbit-one" />
            <div className="hero-art-orbit orbit-two" />
            <div className="hero-art-note">HAFTA<br />TAVSIYASI</div>
            <div className="hero-book-wrap">
              <div className="hero-book-cover">
                <span className="hero-cover-small">IBOOK TANLOVI</span>
                <span className="hero-cover-rule" />
                <span className="hero-cover-title">Bandalar<br />hayotida<br /><i>ilohiy</i><br />qonuniyatlar</span>
                <span className="hero-cover-mark">ibook</span>
              </div>
            </div>
            <div className="hero-audio-card" id="audio">
              <div className="audio-icon"><Headphones size={18} aria-hidden="true" /></div>
              <div className="audio-card-copy"><span>Audio lavha</span><strong>Yangi fikrni tinglang</strong></div>
              <div className="audio-wave" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
              <a className="audio-play-button" href={youtubeUrl} target="_blank" rel="noreferrer" aria-label="YouTube’da audiokitobni tinglash"><ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
            <p className="hero-art-caption">Yangi sahifa. Yangi fikr.</p>
          </div>
        </section>

        <section className="ibook-stat-strip ibook-wrap" id="biz-haqimizda" aria-label="iBook haqida">
          <div className="ibook-stat-intro"><span>iBook haqida</span><p>Kitobsevarlar uchun iliq manzil.</p></div>
          <div className="ibook-stat"><strong>150K<span>+</span></strong><span>Instagram kuzatuvchilari</span></div>
          <div className="ibook-stat"><strong>02</strong><span>Toshkentdagi do‘kon</span></div>
          <a className="ibook-stat-link" href={instagramUrl} target="_blank" rel="noreferrer">Bizni kuzating <ArrowUpRight size={16} aria-hidden="true" /></a>
        </section>

        <section className="ibook-catalog-section" id="katalog">
          <div className="ibook-wrap">
            <div className="section-heading-row">
              <div>
                <p className="ibook-eyebrow"><span className="eyebrow-line" /> Tanlangan asarlar</p>
                <h2>O‘qishga arzigulik <em>kitoblar.</em></h2>
              </div>
              <a className="ibook-text-link desktop-only" href={instagramUrl} target="_blank" rel="noreferrer">To‘liq katalogni Instagram’da ko‘ring <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>

            <div className="catalog-tools">
              <div className="category-list" role="group" aria-label="Kitob turini tanlang">
                {categories.map((item) => (
                  <button className={category === item ? "category-chip is-active" : "category-chip"} key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>
                ))}
              </div>
              <label className="book-search"><Search size={17} aria-hidden="true" /><span className="sr-only">Kitob qidirish</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Kitob yoki muallifni qidiring" /></label>
            </div>

            {filteredBooks.length > 0 ? (
              <div className="book-grid">
                {filteredBooks.map((book, index) => (
                  <article className="book-card" key={book.id}>
                    <button className={`book-cover ${book.cover}`} type="button" onClick={() => setSelectedBook(book)} aria-label={`${book.title} haqida`}>
                      <span className="book-cover-top">iBOOK · KITOBLAR</span>
                      <span className="book-cover-ornament" aria-hidden="true"><i /><i /><i /></span>
                      <span className="book-cover-title">{book.title}</span>
                      <span className="book-cover-author">{book.author}</span>
                      <span className="book-cover-stamp">{String(index + 1).padStart(2, "0")}</span>
                    </button>
                    <div className="book-card-info">
                      <div className="book-card-meta"><span>{book.category}</span><span className="book-card-dot" /><span>{book.type}</span></div>
                      <h3>{book.title}</h3>
                      <p>{book.author}</p>
                      <button className="book-card-link" type="button" onClick={() => setSelectedBook(book)}>Batafsil <ArrowRight size={15} aria-hidden="true" /></button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="no-books"><BookOpen size={23} aria-hidden="true" /><p>Bu so‘rov bo‘yicha kitob topilmadi.</p><button type="button" onClick={() => { setSearch(""); setCategory("Barchasi"); }}>Qidiruvni tozalash</button></div>
            )}

            <a className="ibook-text-link mobile-only" href={instagramUrl} target="_blank" rel="noreferrer">To‘liq katalogni Instagram’da ko‘ring <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </section>

        <section className="ibook-audio-promo ibook-wrap">
          <div className="audio-promo-visual"><span className="audio-promo-record record-back" /><span className="audio-promo-record record-front"><Headphones size={40} aria-hidden="true" /></span><span className="audio-promo-spark">✳</span></div>
          <div className="audio-promo-copy">
            <p className="ibook-eyebrow"><span className="eyebrow-line" /> Quloqchin taqing</p>
            <h2>Yaxshi kitob <em>hamroh bo‘lsin.</em></h2>
            <p>iBook sahifasida audiokitoblar va audio lavhalar bilan tanishing. Sevimli asaringizni yo‘lda ham tinglang.</p>
            <a className="ibook-button ibook-button-dark" href={youtubeUrl} target="_blank" rel="noreferrer">Audio lavhani tinglash <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="audio-promo-index">iB<br />01</div>
        </section>

        <section className="ibook-locations" id="manzillar">
          <div className="ibook-wrap">
            <div className="section-heading-row location-heading">
              <div><p className="ibook-eyebrow"><span className="eyebrow-line" /> Sizga yaqin</p><h2>Bizning <em>manzillar.</em></h2></div>
              <p className="location-heading-note">Kitoblarni qo‘lingizga olib ko‘rish uchun do‘konlarimizga tashrif buyuring.</p>
            </div>
            <div className="location-grid">
              <article className="location-card">
                <div className="location-card-top"><span className="location-index">01 / CHILONZOR</span><span className="location-pin"><MapPin size={18} aria-hidden="true" /></span></div>
                <h3>Chilonzor</h3><p>Shuhrat chorrahasi</p>
                <button type="button" onClick={() => copyAddress("chilonzor", "Chilonzor, Shuhrat chorrahasi, Toshkent")} className="location-action">{copiedLocation === "chilonzor" ? <><Check size={15} /> Manzil nusxalandi</> : <>Manzilni nusxalash <ArrowDownRight size={16} /></>}</button>
              </article>
              <article className="location-card">
                <div className="location-card-top"><span className="location-index">02 / CHORSU</span><span className="location-pin"><MapPin size={18} aria-hidden="true" /></span></div>
                <h3>Chorsu</h3><p>Toshkent kitob markazi</p>
                <button type="button" onClick={() => copyAddress("chorsu", "Chorsu, Toshkent kitob markazi, Toshkent")} className="location-action">{copiedLocation === "chorsu" ? <><Check size={15} /> Manzil nusxalandi</> : <>Manzilni nusxalash <ArrowDownRight size={16} /></>}</button>
              </article>
            </div>
          </div>
        </section>

        <section className="ibook-instagram-cta ibook-wrap">
          <div className="instagram-cta-icon"><Instagram size={22} aria-hidden="true" /></div>
          <div><span>Yangilik va tavsiyalar</span><h2>iBook’ni Instagram’da kuzating.</h2></div>
          <a className="ibook-button ibook-button-light" href={instagramUrl} target="_blank" rel="noreferrer">@ibook.uz <ArrowUpRight size={16} aria-hidden="true" /></a>
        </section>
      </main>

      <footer className="ibook-footer ibook-wrap">
        <a href="#top" className="footer-brand"><img src={logoUrl} alt="iBook" /></a>
        <p>Kitoblar fikrlashni o‘zgartiradi.</p>
        <span>© {new Date().getFullYear()} iBook Uzbekistan</span>
      </footer>

      {selectedBook && (
        <div className="book-dialog-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedBook(null); }}>
          <section className="book-dialog" role="dialog" aria-modal="true" aria-labelledby="book-dialog-title">
            <button className="dialog-close" type="button" aria-label="Yopish" onClick={() => setSelectedBook(null)}><X size={20} aria-hidden="true" /></button>
            <div className={`dialog-cover ${selectedBook.cover}`}><span>iBOOK · {selectedBook.category}</span><strong>{selectedBook.title}</strong><small>{selectedBook.author}</small></div>
            <div className="dialog-copy"><p className="ibook-eyebrow"><span className="eyebrow-line" /> {selectedBook.type}</p><h2 id="book-dialog-title">{selectedBook.title}</h2><p className="dialog-author">{selectedBook.author}</p><p className="dialog-description">{selectedBook.note}</p><p className="dialog-stock-note">Mavjudligi va nashri haqida iBook do‘konlaridan so‘rang.</p><a className="ibook-button ibook-button-dark" href={instagramUrl} target="_blank" rel="noreferrer">Instagram’da so‘rash <ArrowUpRight size={16} aria-hidden="true" /></a></div>
          </section>
        </div>
      )}
    </div>
  );
}
