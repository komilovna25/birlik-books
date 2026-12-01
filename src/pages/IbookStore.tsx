import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Grid2X2,
  Headphones,
  Home,
  Instagram,
  MapPin,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Star,
  Trash2,
  UserRound,
  X,
} from "lucide-react";
import { copyByLanguage, type Language } from "@/data/ibook-copy";
import "@/styles/ibook.css";

type Screen = "home" | "explore" | "book-info";
type InfoTab = "Synopsis" | "Details" | "Author" | "Review";
type Book = { id: string; title: string; author: string; image: string; price: string };
type CartEntry = { book: Book; quantity: number };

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
  { title: "History of the Ancient World’s Society", author: "Dr. Tikendranath Sarkar", rating: 5, reviews: "50" },
  { title: "Magic in the Ancient Greek World: 4", author: "Derek Collins", rating: 4, reviews: "80" },
  { title: "A History of Babylon, 2200 BC - AD 75", author: "Paul-Alain Beaulieu", rating: 4, reviews: "120" },
  { title: "The History of the Ancient World", author: "Susan Wise Bauer", rating: 5, reviews: "90" },
];

const marketCategories = [
  { id: "trending", key: "trending" },
  { id: "romance", key: "romance" },
  { id: "children", key: "children" },
] as const;
const instagramUrl = "https://www.instagram.com/ibook.uz/";
const instagramDmUrl = "https://ig.me/m/ibook.uz";
const youtubeUrl = "https://youtu.be/xSzR3ebUc5c?si=W3T5KNne8nTToiv9";
const logoUrl = `${import.meta.env.BASE_URL}ibook-logo.jpg`;
const bookImage = (filename: string) => `${import.meta.env.BASE_URL}books/${filename}`;

export function IbookStore() {
  const [screen, setScreen] = useState<Screen>("home");
  const [language, setLanguage] = useState<Language>("uz");
  const [activeCategory, setActiveCategory] = useState("trending");
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<InfoTab>("Synopsis");
  const [readerOpen, setReaderOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartNotice, setCartNotice] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [customerNote, setCustomerNote] = useState("");
  const [orderMessage, setOrderMessage] = useState("");
  const [orderCopied, setOrderCopied] = useState(false);
  const t = copyByLanguage[language];
  const cartCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const cartTotal = cart.reduce((sum, entry) => sum + Number(entry.book.price.replace(/[^0-9]/g, "")) * entry.quantity, 0);

  const visibleBooks = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("en");
    if (activeCategory !== "trending") return [];
    return marketBooks.filter((book) => !query || `${book.title} ${book.author}`.toLocaleLowerCase("en").includes(query));
  }, [activeCategory, search]);

  const showBookInfo = () => {
    setActiveTab("Synopsis");
    setScreen("book-info");
  };

  const addToCart = (book: Book) => {
    setCart((items) => {
      const existing = items.find((entry) => entry.book.id === book.id);
      if (existing) return items.map((entry) => entry.book.id === book.id ? { ...entry, quantity: entry.quantity + 1 } : entry);
      return [...items, { book, quantity: 1 }];
    });
    setCartNotice(t.addToast);
    window.setTimeout(() => setCartNotice(""), 1800);
  };

  const updateQuantity = (bookId: string, delta: number) => {
    setCart((items) => items.flatMap((entry) => entry.book.id === bookId
      ? entry.quantity + delta < 1 ? [] : [{ ...entry, quantity: entry.quantity + delta }]
      : [entry]));
  };

  const prepareOrder = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = [
      `📚 ${t.checkoutTitle}`,
      `${t.language}: ${language.toUpperCase()}`,
      `${t.name}: ${customerName.trim()}`,
      `${t.phone}: ${customerPhone.trim()}`,
      `${t.address}: ${customerAddress.trim()}`,
      `${t.cart}:`,
      ...cart.map(({ book, quantity }) => `• ${book.title} — ${book.author} × ${quantity} · ${book.price}`),
      `${t.total}: ₹${cartTotal.toLocaleString("en-IN")}`,
      customerNote.trim() ? `${t.note}: ${customerNote.trim()}` : "",
    ].filter(Boolean).join("\n");
    setOrderMessage(message);
    try {
      await navigator.clipboard.writeText(message);
      setOrderCopied(true);
    } catch {
      setOrderCopied(false);
    }
  };

  const finishOrder = () => {
    setCart([]);
    setCheckoutOpen(false);
    setOrderMessage("");
    setOrderCopied(false);
    setCustomerName("");
    setCustomerPhone("");
    setCustomerAddress("");
    setCustomerNote("");
  };

  const tabLabels: Record<InfoTab, string> = {
    Synopsis: t.tabSynopsis,
    Details: t.tabDetails,
    Author: t.tabAuthor,
    Review: t.tabReview,
  };

  return (
    <div className="ibook-site">
      <div className="ibook-topline">
        <span>{t.tagline}</span>
        <a href={instagramUrl} target="_blank" rel="noreferrer"><Instagram size={14} aria-hidden="true" /> 150K Instagram <ArrowUpRight size={13} aria-hidden="true" /></a>
      </div>

      <header className="ibook-header">
        <a className="ibook-brand" href="#top" aria-label="iBook" onClick={() => setScreen("home")}><img src={logoUrl} alt="iBook" /></a>
        <nav className="ibook-nav" aria-label={t.navExplore}>
          <button type="button" className={screen === "home" ? "nav-choice is-current" : "nav-choice"} onClick={() => setScreen("home")}>{t.navHome}</button>
          <button type="button" className={screen === "explore" ? "nav-choice is-current" : "nav-choice"} onClick={() => setScreen("explore")}>{t.navExplore}</button>
          {screen === "book-info" && <button type="button" className="nav-choice is-current" onClick={showBookInfo}>{t.navBookInfo}</button>}
        </nav>
        <div className="ibook-header-actions">
          {searchOpen && <label className="header-search"><span className="sr-only">{t.search}</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t.search} autoFocus /><button type="button" onClick={() => { setSearch(""); setSearchOpen(false); }} aria-label={t.closeSearch}><X size={15} /></button></label>}
          <button className="icon-button header-search-toggle" type="button" aria-label={t.search} onClick={() => { setSearchOpen((open) => !open); setScreen("explore"); }}><Search size={18} aria-hidden="true" /></button>
          <button className="icon-button notification-button" type="button" aria-label={t.notifications}><Bell size={17} aria-hidden="true" /></button>
          <button className="icon-button saved-toggle" type="button" aria-label={saved ? t.unsave : t.saved} onClick={() => setSaved((value) => !value)}><Bookmark size={17} fill={saved ? "currentColor" : "none"} aria-hidden="true" /></button>
          <div className="header-dropdown language-dropdown">
            <button className="language-toggle" type="button" aria-label={`${t.language}: ${language.toUpperCase()}`} aria-expanded={languageOpen} onClick={() => { setLanguageOpen((open) => !open); setCartOpen(false); }}><span>{language.toUpperCase()}</span><ChevronDown size={13} /></button>
            {languageOpen && <div className="language-menu" role="menu" aria-label={t.language}>
              <button type="button" role="menuitem" lang="uz" onClick={() => { setLanguage("uz"); setLanguageOpen(false); }}>O‘zbekcha <span>{language === "uz" ? "✓" : ""}</span></button>
              <button type="button" role="menuitem" lang="ru" onClick={() => { setLanguage("ru"); setLanguageOpen(false); }}>Русский <span>{language === "ru" ? "✓" : ""}</span></button>
              <button type="button" role="menuitem" lang="en" onClick={() => { setLanguage("en"); setLanguageOpen(false); }}>English <span>{language === "en" ? "✓" : ""}</span></button>
            </div>}
          </div>
          <div className="header-dropdown cart-dropdown">
            <button className="cart-toggle" type="button" aria-expanded={cartOpen} onClick={() => { setCartOpen((open) => !open); setLanguageOpen(false); }}><ShoppingBag size={16} aria-hidden="true" /><span>{t.cart}</span><b>{cartCount}</b><ChevronDown size={13} aria-hidden="true" /></button>
            {cartOpen && <section className="cart-popover" aria-label={t.cart}>
              <div className="cart-popover-heading"><strong>{t.cart}</strong><button type="button" aria-label={t.close} onClick={() => setCartOpen(false)}><X size={16} /></button></div>
              {cart.length === 0 ? <div className="cart-empty"><ShoppingBag size={23} /><p>{t.cartEmpty}</p><button type="button" onClick={() => { setScreen("explore"); setCartOpen(false); }}>{t.continueShopping}</button></div> : <>
                <div className="cart-lines">{cart.map(({ book, quantity }) => <article className="cart-line" key={book.id}>
                  <img src={bookImage(book.image)} alt="" />
                  <div className="cart-line-copy"><strong>{book.title}</strong><span>{book.author}</span><b>{book.price}</b><div className="quantity-control"><button type="button" aria-label={t.decrease} onClick={() => updateQuantity(book.id, -1)}><Minus size={12} /></button><span>{quantity}</span><button type="button" aria-label={t.increase} onClick={() => updateQuantity(book.id, 1)}><Plus size={12} /></button></div></div>
                  <button className="remove-cart-item" type="button" aria-label={`${t.remove}: ${book.title}`} onClick={() => setCart((items) => items.filter((entry) => entry.book.id !== book.id))}><Trash2 size={15} /><span>{t.remove}</span></button>
                </article>)}</div>
                <div className="cart-total"><span>{t.total}</span><strong>₹{cartTotal.toLocaleString("en-IN")}</strong></div>
                <button className="cart-checkout" type="button" onClick={() => { setCheckoutOpen(true); setCartOpen(false); setOrderMessage(""); }}>{t.checkout} <ArrowRight size={15} /></button>
              </>}
            </section>}
          </div>
        </div>
      </header>

      <main id="top" className="ibook-wrap ibook-app-content">
        {screen === "home" && <section className="home-screen" aria-labelledby="home-heading">
          <div className="page-title-row"><div><span className="screen-kicker">{t.chosenBooks}</span><h1 id="home-heading">{t.homeTitle}</h1></div><button className="round-arrow" type="button" onClick={() => setScreen("explore")} aria-label={t.goToMarket}><ArrowRight size={18} /></button></div>
          <article className="featured-book">
            <div className="featured-image"><img src={bookImage("food-in-ancient-world.jpg")} alt="Ancient fruit artwork from Food in the Ancient World" /><span className="featured-badge"><Headphones size={12} /> {t.audioBook}</span><button className="feature-bookmark" type="button" aria-label={saved ? t.unsave : t.saved} onClick={() => setSaved((value) => !value)}><Bookmark size={17} fill={saved ? "currentColor" : "none"} /></button></div>
            <div className="featured-details"><div className="featured-copy"><span>{t.editorsChoice}</span><h2>Food in the Ancient World from A to Z</h2><p>By Andrew Dalby</p></div><div className="featured-listen"><a href={youtubeUrl} target="_blank" rel="noreferrer" aria-label="15 soatlik audiokitobni tinglash"><span className="listen-play"><Headphones size={15} /></span><span><strong>15h Listen</strong><small>{t.audioEdition}</small></span><ArrowUpRight size={16} /></a></div></div>
          </article>

          <div className="subsection-heading"><div><span className="screen-kicker">{t.readersPicks}</span><h2>{t.popularBooks}</h2></div><button type="button" className="view-all" onClick={() => setScreen("explore")}>{t.exploreAll} <ChevronRight size={15} /></button></div>
          <div className="popular-list">{popularBooks.map((book, index) => <article className="popular-row" key={book.title}>
            <span className={`popular-thumb popular-cover-${index + 1}`}><BookOpen size={17} aria-hidden="true" /></span>
            <span className="popular-copy"><strong>{book.title}</strong><small>{book.author}</small><span className="popular-rating">{Array.from({ length: 5 }, (_, starIndex) => <Star key={starIndex} size={10} fill={starIndex < book.rating ? "currentColor" : "none"} />)} <small>{book.reviews} {language === "uz" ? "sharh" : language === "ru" ? "отзывов" : "ratings"}</small></span></span>
          </article>)}</div>

          <div className="home-bottom-callout"><div className="callout-icon"><BookOpen size={17} /></div><div><strong>{t.newBookPrompt}</strong><span>{t.browseCatalog}</span></div><button type="button" onClick={() => setScreen("explore")} aria-label={t.goToMarket}><ArrowRight size={17} /></button></div>

          <section className="instagram-picks" aria-labelledby="instagram-picks-heading">
            <div className="instagram-picks-heading"><div><span className="screen-kicker">{t.instagramPicks}</span><h2 id="instagram-picks-heading">{t.instagramPicksTitle}</h2></div><a href={instagramUrl} target="_blank" rel="noreferrer" aria-label={t.followInstagram}><Instagram size={17} /><ArrowUpRight size={14} /></a></div>
            <div className="instagram-picks-grid">
              <a className="instagram-pick-card" href={instagramUrl} target="_blank" rel="noreferrer"><img src={bookImage("ibook-instagram-1.jpg")} alt={t.instagramPickCaption} /><span><Instagram size={13} /> @ibook.uz · 30.11.2026</span></a>
              <a className="instagram-pick-card" href={instagramUrl} target="_blank" rel="noreferrer"><img src={bookImage("ibook-instagram-2.jpg")} alt={t.instagramPickCaption} /><span><Instagram size={13} /> @ibook.uz · 29.11.2026</span></a>
            </div>
          </section>
        </section>}

        {screen === "explore" && <section className="explore-screen" aria-labelledby="explore-heading">
          <div className="page-title-row explore-title-row"><div><span className="screen-kicker">{t.exploreKicker}</span><h1 id="explore-heading">{t.exploreTitle}</h1></div><a className="text-link" href={instagramUrl} target="_blank" rel="noreferrer">{t.instagramLink} <ArrowUpRight size={14} /></a></div>
          <div className="category-chips" role="group" aria-label={t.exploreTitle}>{marketCategories.map((category) => <button type="button" key={category.id} className={activeCategory === category.id ? "category-chip is-active" : "category-chip"} onClick={() => setActiveCategory(category.id)} aria-pressed={activeCategory === category.id}>{t[category.key]}</button>)}</div>
          {search && <p className="search-summary">“{search}” {visibleBooks.length} {t.searchCount}</p>}
          <div className="market-grid">{visibleBooks.map((book) => <article className="market-book-card" key={book.id}>
            {book.id === "homeric-hymns" ? <button className="market-art" type="button" onClick={showBookInfo} aria-label={`${book.title} — ${t.navBookInfo}`}><img src={bookImage(book.image)} alt={`${book.title} book artwork`} /><span className="market-audio-mark"><Headphones size={13} /></span></button> : <div className="market-art"><img src={bookImage(book.image)} alt={`${book.title} book artwork`} /></div>}
            <div className="market-card-copy">{book.id === "homeric-hymns" ? <button type="button" className="market-title" onClick={showBookInfo}>{book.title}</button> : <span className="market-title">{book.title}</span>}<span className="market-author">By {book.author}</span><div className="market-buy-row"><strong>{book.price}</strong><button type="button" className="buy-button" onClick={() => addToCart(book)}>{t.addToCart}</button></div></div>
          </article>)}</div>
          {visibleBooks.length === 0 && <div className="empty-search"><Search size={20} /><p>{search ? t.emptySearch : t.emptyCategory}</p></div>}
          <div className="market-note"><span><BookOpen size={16} /></span><p>{t.availability} <a href={instagramUrl} target="_blank" rel="noreferrer">{t.storeInstagram}</a>.</p></div>
        </section>}

        {screen === "book-info" && <section className="book-info-screen" aria-labelledby="book-info-heading">
          <div className="book-info-topline"><button type="button" className="back-button" onClick={() => setScreen("explore")}><ArrowLeft size={17} /> <span>{t.navExplore}</span></button><span className="screen-kicker">{t.bookInfo}</span><button className="icon-button detail-bookmark" type="button" onClick={() => setSaved((value) => !value)} aria-label={saved ? t.unsave : t.saved}><Bookmark size={19} fill={saved ? "currentColor" : "none"} /></button></div>
          <div className="book-info-layout">
            <div className="detail-art-wrap"><img className="detail-art" src={bookImage(bookInfo.image)} alt="The Homeric Hymns illustration" /><span className="detail-art-caption"><Headphones size={14} /> {t.audioBook} · CLASSICS</span></div>
            <div className="book-information">
              <div className="book-name-price"><div><span className="screen-kicker">{t.ancientGreek}</span><h1 id="book-info-heading">The Homeric Hymns</h1><p className="book-byline">By <strong>Michael Crudden</strong></p></div><strong className="book-price">₹757</strong></div>
              <div className="book-facts"><div><span>{t.released}</span><strong>2021</strong></div><div><span>{t.part}</span><strong>16</strong></div><div><span>{t.pages}</span><strong>340</strong></div></div>
              <div className="detail-tabs" role="tablist" aria-label={t.navBookInfo}>{(["Synopsis", "Details", "Author", "Review"] as InfoTab[]).map((tab) => <button role="tab" type="button" key={tab} className={activeTab === tab ? "detail-tab is-active" : "detail-tab"} aria-selected={activeTab === tab} onClick={() => setActiveTab(tab)}>{tabLabels[tab]}</button>)}</div>
              <div className="detail-tab-content" role="tabpanel">
                {activeTab === "Synopsis" && <p>{t.synopsis}</p>}
                {activeTab === "Details" && <p>{t.details}</p>}
                {activeTab === "Author" && <p>{t.authorInfo}</p>}
                {activeTab === "Review" && <p>{t.reviewInfo}</p>}
              </div>
              <div className="book-actions"><button className="start-reading" type="button" onClick={() => setReaderOpen(true)}><BookOpen size={15} /> {t.startReading}</button><a className="play-audio" href={youtubeUrl} target="_blank" rel="noreferrer"><Headphones size={15} /> {t.playAudio} <ArrowUpRight size={13} /></a></div>
            </div>
          </div>
          <div className="detail-shop-note"><span><MapPin size={15} /></span><p>{t.findBook} <a href={instagramUrl} target="_blank" rel="noreferrer">@ibook.uz</a> {t.findBookEnd}</p><button type="button" className="detail-add-button" onClick={() => addToCart(bookInfo)}>{t.addToCart} <ShoppingBag size={14} /></button></div>
        </section>}
      </main>

      <footer className="ibook-footer ibook-wrap"><div className="footer-locations"><MapPin size={14} /><span>Chilonzor, Shuhrat chorrahasi</span><i /><span>Chorsu, Toshkent kitob markazi</span></div><a href={instagramUrl} target="_blank" rel="noreferrer"><Instagram size={15} /> @ibook.uz <ArrowUpRight size={13} /></a></footer>

      <nav className="mobile-bottom-nav" aria-label={t.navExplore}>
        <button type="button" className={screen === "home" ? "bottom-nav-item is-active" : "bottom-nav-item"} onClick={() => setScreen("home")}><Home size={18} /><span>{t.navHome}</span></button>
        <button type="button" className={screen === "explore" ? "bottom-nav-item is-active" : "bottom-nav-item"} onClick={() => setScreen("explore")}><Grid2X2 size={18} /><span>{t.navExplore}</span></button>
        <button type="button" className="bottom-nav-item" onClick={() => setSaved((value) => !value)}><Bookmark size={18} fill={saved ? "currentColor" : "none"} /><span>{t.bottomSaved}</span></button>
        <a className="bottom-nav-item" href={instagramUrl} target="_blank" rel="noreferrer"><UserRound size={18} /><span>{t.bottomProfile}</span></a>
      </nav>

      {cartNotice && <div className="cart-toast" role="status"><ShoppingBag size={15} /> {cartNotice}</div>}

      {checkoutOpen && <div className="checkout-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setCheckoutOpen(false); }}>
        <section className="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-heading">
          <button className="checkout-close" type="button" onClick={() => setCheckoutOpen(false)} aria-label={t.close}><X size={18} /></button>
          {!orderMessage ? <>
            <span className="screen-kicker">{t.cart}</span><h2 id="checkout-heading">{t.checkoutTitle}</h2><p className="checkout-hint">{t.checkoutHint}</p>
            <div className="checkout-summary">{cart.map(({ book, quantity }) => <div key={book.id}><span>{book.title} × {quantity}</span><strong>{book.price}</strong></div>)}<div className="checkout-grand-total"><span>{t.total}</span><strong>₹{cartTotal.toLocaleString("en-IN")}</strong></div></div>
            <form className="checkout-form" onSubmit={prepareOrder}>
              <label>{t.name}<input required minLength={2} value={customerName} onChange={(event) => setCustomerName(event.target.value)} /></label>
              <label>{t.phone}<input required type="tel" minLength={5} value={customerPhone} onChange={(event) => setCustomerPhone(event.target.value)} placeholder="+998 90 123 45 67" /></label>
              <label>{t.address}<input required minLength={4} value={customerAddress} onChange={(event) => setCustomerAddress(event.target.value)} /></label>
              <label>{t.note}<textarea rows={2} value={customerNote} onChange={(event) => setCustomerNote(event.target.value)} /></label>
              <div className="checkout-form-actions"><button type="button" className="checkout-cancel" onClick={() => setCheckoutOpen(false)}>{t.cancel}</button><button className="checkout-submit" type="submit">{t.sendOrder} <ArrowRight size={15} /></button></div>
            </form>
          </> : <div className="order-ready">
            <span className="order-ready-mark">✓</span><h2 id="checkout-heading">{t.checkoutTitle}</h2><p>{orderCopied ? t.copiedOrder : t.shareOrderError}</p>
            <label>{t.orderText}<textarea rows={8} readOnly value={orderMessage} onFocus={(event) => event.currentTarget.select()} /></label>
            <a className="instagram-order-link" href={instagramDmUrl} target="_blank" rel="noreferrer"><Instagram size={16} /> {t.openInstagramChat} <ArrowUpRight size={14} /></a>
            <button className="checkout-submit finish-order" type="button" onClick={finishOrder}>{t.finish}</button>
          </div>}
        </section>
      </div>}

      {readerOpen && <div className="reader-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setReaderOpen(false); }}><section className="reader-modal" role="dialog" aria-modal="true" aria-labelledby="reader-title"><button className="reader-close" type="button" onClick={() => setReaderOpen(false)} aria-label={t.close}><X size={18} /></button><span className="screen-kicker">{t.readerPreview}</span><h2 id="reader-title">The Homeric Hymns</h2><p>{t.synopsis}</p><div className="reader-progress"><span /><small>{t.reading}</small></div><a href={instagramUrl} target="_blank" rel="noreferrer">{t.askAboutBook} <ArrowUpRight size={14} /></a></section></div>}
    </div>
  );
}
