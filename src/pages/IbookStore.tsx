import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Bookmark,
  BookOpen,
  ChevronRight,
  Grid2X2,
  Headphones,
  Home,
  Instagram,
  MapPin,
  Search,
  ShoppingBag,
  Star,
  UserRound,
  X,
} from "lucide-react";
import "@/styles/ibook.css";

type Screen = "home" | "explore" | "book-info";
type Book = {
  id: string;
  title: string;
  author: string;
  image: string;
  price: string;
};
type InfoTab = "Synopsis" | "Details" | "Author" | "Review";

const bookInfo: Book = {
  id: "homeric-hymns",
  title: "The Homeric Hymns",
  author: "Michael Crudden",
  image: "homeric-hymns.jpg",
  price: "₹757",
};

const marketBooks: Book[] = [
  { id: "republic", title: "The Republic", author: "Plato", image: "the-republic.jpg", price: "₹285" },
  { id: "ancient-world", title: "Ancient World", author: "Susan Wise Bauer", image: "ancient-world.jpg", price: "₹2,598" },
  { id: "allegory", title: "Allegory of Cave", author: "Plato", image: "allegory-of-cave.jpg", price: "₹549" },
  bookInfo,
];

const popularBooks = [
  { title: "History of the Ancient World’s Society", author: "Dr. Tikendranath Sarkar", rating: 5, reviews: "50 Ratings", cover: "popular-cover-one" },
  { title: "Magic in the Ancient Greek World: 4", author: "Derek Collins", rating: 4, reviews: "80 Ratings", cover: "popular-cover-two" },
  { title: "A History of Babylon, 2200 BC - AD 75", author: "Paul-Alain Beaulieu", rating: 4, reviews: "120 Ratings", cover: "popular-cover-three" },
  { title: "The History of the Ancient World", author: "Susan Wise Bauer", rating: 5, reviews: "90 Ratings", cover: "popular-cover-four" },
];

const categories = ["🔥 Trending", "❤️ Romance", "👶 Children"];
const instagramUrl = "https://www.instagram.com/ibook.uz/";
const youtubeUrl = "https://youtu.be/xSzR3ebUc5c?si=W3T5KNne8nTToiv9";
const logoUrl = `${import.meta.env.BASE_URL}ibook-logo.jpg`;
const bookImage = (filename: string) => `${import.meta.env.BASE_URL}books/${filename}`;
const synopsis = "‘With fair-tressed Demeter, the sacred goddess, my song begins. With herself and her slim-ankled daughter, whom Aidoneus once abducted…’ Most people are familiar, at least by repute, with the two great epics of Homer, the Iliad and the Odyssey, but few are aware that other poems survive that were attributed to Homer in ancient times. The Homeric Hymns are now known to be the work of various poets working in the same tradition, probably during the seventh and sixth centuries BC.";

export function IbookStore() {
  const [screen, setScreen] = useState<Screen>("home");
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<InfoTab>("Synopsis");
  const [readerOpen, setReaderOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  const visibleBooks = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("en");
    if (activeCategory !== categories[0]) return [];
    return marketBooks.filter((book) => !query || `${book.title} ${book.author}`.toLocaleLowerCase("en").includes(query));
  }, [activeCategory, search]);

  const showBookInfo = () => {
    setActiveTab("Synopsis");
    setScreen("book-info");
  };

  return (
    <div className="ibook-site">
      <div className="ibook-topline">
        <span>Kitoblar fikrlashni o‘zgartiradi.</span>
        <a href={instagramUrl} target="_blank" rel="noreferrer"><Instagram size={14} aria-hidden="true" /> 150K Instagram <ArrowUpRight size={13} aria-hidden="true" /></a>
      </div>

      <header className="ibook-header">
        <a className="ibook-brand" href="#top" aria-label="iBook bosh sahifa" onClick={() => setScreen("home")}><img src={logoUrl} alt="iBook" /></a>
        <nav className="ibook-nav" aria-label="Asosiy menyu">
          <button type="button" className={screen === "home" ? "nav-choice is-current" : "nav-choice"} onClick={() => setScreen("home")}>Home</button>
          <button type="button" className={screen === "explore" ? "nav-choice is-current" : "nav-choice"} onClick={() => setScreen("explore")}>Explore Market</button>
          {screen === "book-info" && <button type="button" className="nav-choice is-current" onClick={showBookInfo}>Book Info</button>}
        </nav>
        <div className="ibook-header-actions">
          {searchOpen && <label className="header-search"><span className="sr-only">Kitob qidirish</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search books" autoFocus /><button type="button" onClick={() => { setSearch(""); setSearchOpen(false); }} aria-label="Qidiruvni yopish"><X size={15} /></button></label>}
          <button className="icon-button header-search-toggle" type="button" aria-label="Qidirish" onClick={() => { setSearchOpen((open) => !open); setScreen("explore"); }}><Search size={18} aria-hidden="true" /></button>
          <button className="icon-button" type="button" aria-label="Bildirishnomalar"><Bell size={17} aria-hidden="true" /></button>
          <button className="icon-button saved-toggle" type="button" aria-label={saved ? "Saqlanganlardan olib tashlash" : "Sevimlilarga saqlash"} onClick={() => setSaved((value) => !value)}><Bookmark size={17} fill={saved ? "currentColor" : "none"} aria-hidden="true" /></button>
          <a className="ibook-header-cta" href={instagramUrl} target="_blank" rel="noreferrer"><ShoppingBag size={15} aria-hidden="true" /> Buy books</a>
        </div>
      </header>

      <main id="top" className="ibook-wrap ibook-app-content">
        {screen === "home" && (
          <section className="home-screen" aria-labelledby="home-heading">
            <div className="page-title-row"><div><span className="screen-kicker">TANLANGAN KITOBLAR</span><h1 id="home-heading">Good books, <em>good thoughts.</em></h1></div><button className="round-arrow" type="button" onClick={() => setScreen("explore")} aria-label="Explore Market"><ArrowRight size={18} /></button></div>
            <article className="featured-book">
              <div className="featured-image"><img src={bookImage("food-in-ancient-world.jpg")} alt="Qadimgi dunyo taomlari tasvirlangan kitob rasmi" /><span className="featured-badge"><Headphones size={12} /> AUDIOBOOK</span><button className="feature-bookmark" type="button" aria-label="Sevimlilarga saqlash" onClick={() => setSaved((value) => !value)}><Bookmark size={17} fill={saved ? "currentColor" : "none"} /></button></div>
              <div className="featured-details"><div className="featured-copy"><span>EDITOR’S CHOICE · HISTORY</span><h2>Food in the Ancient World from A to Z</h2><p>By Andrew Dalby</p></div><div className="featured-listen"><a href={youtubeUrl} target="_blank" rel="noreferrer" aria-label="15 soatlik audiokitobni tinglash"><span className="listen-play"><Headphones size={15} /></span><span><strong>15h Listen</strong><small>Audio edition</small></span><ArrowUpRight size={16} /></a></div></div>
            </article>

            <div className="subsection-heading"><div><span className="screen-kicker">READERS’ PICKS</span><h2>Popular Books</h2></div><button type="button" className="view-all" onClick={() => setScreen("explore")}>Explore all <ChevronRight size={15} /></button></div>
            <div className="popular-list">
              {popularBooks.map((book) => (
                <article className="popular-row" key={book.title}>
                  <span className={`popular-thumb ${book.cover}`}><BookOpen size={17} aria-hidden="true" /></span>
                  <span className="popular-copy"><strong>{book.title}</strong><small>{book.author}</small><span className="popular-rating">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={10} fill={index < book.rating ? "currentColor" : "none"} />)} <small>{book.reviews}</small></span></span>
                </article>
              ))}
            </div>

            <div className="home-bottom-callout"><div className="callout-icon"><BookOpen size={17} /></div><div><strong>Yangi asar izlayapsizmi?</strong><span>Explore Market’dan o‘zingizga mos kitob toping.</span></div><button type="button" onClick={() => setScreen("explore")} aria-label="Explore Market"><ArrowRight size={17} /></button></div>
          </section>
        )}

        {screen === "explore" && (
          <section className="explore-screen" aria-labelledby="explore-heading">
            <div className="page-title-row explore-title-row"><div><span className="screen-kicker">SIZ UCHUN SARALANDI</span><h1 id="explore-heading">Explore Market</h1></div><a className="text-link" href={instagramUrl} target="_blank" rel="noreferrer">iBook Instagram <ArrowUpRight size={14} /></a></div>
            <div className="category-chips" role="group" aria-label="Kitob toifasi">{categories.map((item) => <button type="button" key={item} className={activeCategory === item ? "category-chip is-active" : "category-chip"} onClick={() => setActiveCategory(item)} aria-pressed={activeCategory === item}>{item}</button>)}</div>
            {search && <p className="search-summary">“{search}” bo‘yicha {visibleBooks.length} ta kitob</p>}
            <div className="market-grid">
              {visibleBooks.map((book) => (
                <article className="market-book-card" key={book.id}>
                  {book.id === "homeric-hymns" ? <button className="market-art" type="button" onClick={showBookInfo} aria-label={`${book.title} kitob ma’lumoti`}><img src={bookImage(book.image)} alt={`${book.title} uchun rasm`} /><span className="market-audio-mark"><Headphones size={13} /></span></button> : <div className="market-art"><img src={bookImage(book.image)} alt={`${book.title} uchun rasm`} /></div>}
                  <div className="market-card-copy">{book.id === "homeric-hymns" ? <button type="button" className="market-title" onClick={showBookInfo}>{book.title}</button> : <span className="market-title">{book.title}</span>}<span className="market-author">By {book.author}</span><div className="market-buy-row"><strong>{book.price}</strong><a href={instagramUrl} target="_blank" rel="noreferrer" className="buy-button">Buy</a></div></div>
                </article>
              ))}
            </div>
            {visibleBooks.length === 0 && <div className="empty-search"><Search size={20} /><p>{search ? "Kitob topilmadi. Boshqa nom bilan qidirib ko‘ring." : "Bu bo‘lim uchun kitoblar tez orada qo‘shiladi."}</p></div>}
            <div className="market-note"><span><BookOpen size={16} /></span><p>Kitoblarning mavjudligini va buyurtma tafsilotlarini <a href={instagramUrl} target="_blank" rel="noreferrer">iBook Instagram</a> sahifasidan aniqlang.</p></div>
          </section>
        )}

        {screen === "book-info" && (
          <section className="book-info-screen" aria-labelledby="book-info-heading">
            <div className="book-info-topline"><button type="button" className="back-button" onClick={() => setScreen("explore")}><ArrowLeft size={17} /> <span>Explore Market</span></button><span className="screen-kicker">BOOK INFO</span><button className="icon-button detail-bookmark" type="button" onClick={() => setSaved((value) => !value)} aria-label={saved ? "Sevimlilardan olib tashlash" : "Sevimlilarga saqlash"}><Bookmark size={19} fill={saved ? "currentColor" : "none"} /></button></div>
            <div className="book-info-layout">
              <div className="detail-art-wrap"><img className="detail-art" src={bookImage(bookInfo.image)} alt="The Homeric Hymns kitobidagi tasvir" /><span className="detail-art-caption"><Headphones size={14} /> AUDIOBOOK · CLASSICS</span></div>
              <div className="book-information">
                <div className="book-name-price"><div><span className="screen-kicker">ANCIENT GREEK LITERATURE</span><h1 id="book-info-heading">The Homeric Hymns</h1><p className="book-byline">By <strong>Michael Crudden</strong></p></div><strong className="book-price">₹757</strong></div>
                <div className="book-facts"><div><span>Released</span><strong>2021</strong></div><div><span>Part</span><strong>16</strong></div><div><span>Pages</span><strong>340</strong></div></div>
                <div className="detail-tabs" role="tablist" aria-label="Kitob tafsilotlari">{(["Synopsis", "Details", "Author", "Review"] as InfoTab[]).map((tab) => <button role="tab" type="button" key={tab} className={activeTab === tab ? "detail-tab is-active" : "detail-tab"} aria-selected={activeTab === tab} onClick={() => setActiveTab(tab)}>{tab}</button>)}</div>
                <div className="detail-tab-content" role="tabpanel">
                  {activeTab === "Synopsis" && <p>{synopsis}</p>}
                  {activeTab === "Details" && <p>Released in 2021 · 16 parts · 340 pages. A collection of ancient Greek hymns traditionally associated with Homer.</p>}
                  {activeTab === "Author" && <p><strong>Michael Crudden</strong> is the editor and translator credited for this edition of The Homeric Hymns.</p>}
                  {activeTab === "Review" && <p>Reviews for this edition are not listed yet. Visit iBook to ask about the book or share your thoughts after reading.</p>}
                </div>
                <div className="book-actions"><button className="start-reading" type="button" onClick={() => setReaderOpen(true)}><BookOpen size={15} /> Start Reading</button><a className="play-audio" href={youtubeUrl} target="_blank" rel="noreferrer"><Headphones size={15} /> Play Audio <ArrowUpRight size={13} /></a></div>
              </div>
            </div>
            <div className="detail-shop-note"><span><MapPin size={15} /></span><p>Find this book at our Tashkent stores or message <a href={instagramUrl} target="_blank" rel="noreferrer">@ibook.uz</a> to check availability.</p></div>
          </section>
        )}
      </main>

      <footer className="ibook-footer ibook-wrap">
        <div className="footer-locations"><MapPin size={14} /><span>Chilonzor, Shuhrat chorrahasi</span><i /> <span>Chorsu, Toshkent kitob markazi</span></div>
        <a href={instagramUrl} target="_blank" rel="noreferrer"><Instagram size={15} /> @ibook.uz <ArrowUpRight size={13} /></a>
      </footer>

      <nav className="mobile-bottom-nav" aria-label="Pastki navigatsiya">
        <button type="button" className={screen === "home" ? "bottom-nav-item is-active" : "bottom-nav-item"} onClick={() => setScreen("home")}><Home size={18} /><span>Home</span></button>
        <button type="button" className={screen === "explore" ? "bottom-nav-item is-active" : "bottom-nav-item"} onClick={() => setScreen("explore")}><Grid2X2 size={18} /><span>Explore</span></button>
        <button type="button" className="bottom-nav-item" onClick={() => { setSaved((value) => !value); setScreen("explore"); }}><Bookmark size={18} fill={saved ? "currentColor" : "none"} /><span>Saved</span></button>
        <a className="bottom-nav-item" href={instagramUrl} target="_blank" rel="noreferrer"><UserRound size={18} /><span>Profile</span></a>
      </nav>

      {readerOpen && <div className="reader-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setReaderOpen(false); }}><section className="reader-modal" role="dialog" aria-modal="true" aria-labelledby="reader-title"><button className="reader-close" type="button" onClick={() => setReaderOpen(false)} aria-label="O‘qish oynasini yopish"><X size={18} /></button><span className="screen-kicker">READING PREVIEW · PART 01</span><h2 id="reader-title">The Homeric Hymns</h2><p>{synopsis}</p><div className="reader-progress"><span /><small>Preview</small></div><a href={instagramUrl} target="_blank" rel="noreferrer">To‘liq nashr haqida so‘rash <ArrowUpRight size={14} /></a></section></div>}

    </div>
  );
}
