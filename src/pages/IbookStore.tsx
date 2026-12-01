import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Grid2X2,
  Home,
  Instagram,
  MapPin,
  Minus,
  Newspaper,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  UserRound,
  X,
} from "lucide-react";
import { copyByLanguage, type Language } from "@/data/ibook-copy";
import { ibookExtraCopy } from "@/data/ibook-extra-copy";
import { ibookCatalog, type IbookBook } from "@/data/ibook-books";
import "@/styles/ibook.css";

type Screen = "home" | "explore" | "book-info";
type InfoTab = "Synopsis" | "Details" | "Author" | "Review";
type CartEntry = { book: IbookBook; quantity: number };

const marketBooks = ibookCatalog;
const featuredBook = marketBooks.find((book) => book.id === "osmir")!;

const marketCategories = [
  { id: "all", key: "allBooks" },
  { id: "badiiy", key: "fiction" },
  { id: "marifiy", key: "educational" },
] as const;
const instagramUrl = "https://www.instagram.com/ibook.uz/";
const instagramDmUrl = "https://ig.me/m/ibook.uz";
const logoUrl = `${import.meta.env.BASE_URL}ibook-logo.jpg`;
const bookImage = (filename: string) => `${import.meta.env.BASE_URL}books/${filename}`;

export function IbookStore() {
  const [screen, setScreen] = useState<Screen>("home");
  const [language, setLanguage] = useState<Language>("uz");
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<InfoTab>("Synopsis");
  const [activeBook, setActiveBook] = useState<IbookBook>(featuredBook);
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
  const t = { ...copyByLanguage[language], ...ibookExtraCopy[language] };
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `${t.tagline} | iBook`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.tagline);
  }, [language, t.tagline]);
  const cartCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const cartTotal = cart.reduce((sum, entry) => sum + (entry.book.price ?? 0) * entry.quantity, 0);
  const cartHasUnknownPrice = cart.some((entry) => entry.book.price === null);
  const numberLocale = language === "uz" ? "uz-UZ" : language === "ru" ? "ru-RU" : "en-US";
  const bookCopy = (book: IbookBook) => book.translations[language];
  const bookTitle = (book: IbookBook) => bookCopy(book).title;
  const displayPrice = (price: number | null) => price === null ? t.priceInquiry : `${price.toLocaleString(numberLocale)} ${t.currency}`;
  const displayTotal = cartHasUnknownPrice ? t.pricePending : `${cartTotal.toLocaleString(numberLocale)} ${t.currency}`;

  const visibleBooks = useMemo(() => {
    const query = search.trim().toLocaleLowerCase(language);
    return marketBooks.filter((book) => (activeCategory === "all" || book.category === activeCategory)
      && (!query || Object.values(book.translations).some((copy) => `${copy.title} ${copy.author}`.toLocaleLowerCase(language).includes(query))));
  }, [activeCategory, language, search]);

  const showBookInfo = (book: IbookBook) => {
    setActiveBook(book);
    setActiveTab("Synopsis");
    setScreen("book-info");
  };

  const addToCart = (book: IbookBook) => {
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
      ...cart.map(({ book, quantity }) => `• ${bookTitle(book)} — ${bookCopy(book).author} × ${quantity} · ${displayPrice(book.price)}`),
      `${t.total}: ${displayTotal}`,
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
  const categoryLabels = {
    badiiy: t.fiction,
    marifiy: t.educational,
  };

  return (
    <div className="ibook-site">
      <div className="ibook-topline">
        <span>{t.tagline}</span>
        <a href={instagramUrl} target="_blank" rel="noreferrer"><Instagram size={14} aria-hidden="true" /> {t.followersCount} <ArrowUpRight size={13} aria-hidden="true" /></a>
      </div>

      <header className="ibook-header">
        <a className="ibook-brand" href="#top" aria-label="iBook" onClick={() => setScreen("home")}><img src={logoUrl} alt="iBook" /></a>
        <nav className="ibook-nav" aria-label={t.navExplore}>
          <button type="button" className={screen === "home" ? "nav-choice is-current" : "nav-choice"} onClick={() => setScreen("home")}>{t.navHome}</button>
          <button type="button" className={screen === "explore" ? "nav-choice is-current" : "nav-choice"} onClick={() => setScreen("explore")}>{t.navExplore}</button>
          {screen === "book-info" && <button type="button" className="nav-choice is-current" onClick={() => showBookInfo(activeBook)}>{t.navBookInfo}</button>}
        </nav>
        <div className="ibook-header-actions">
          {searchOpen && <label className="header-search"><span className="sr-only">{t.search}</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t.search} autoFocus /><button type="button" onClick={() => { setSearch(""); setSearchOpen(false); }} aria-label={t.closeSearch}><X size={15} /></button></label>}
          <button className="icon-button header-search-toggle" type="button" aria-label={t.search} onClick={() => { setSearchOpen((open) => !open); setScreen("explore"); }}><Search size={18} aria-hidden="true" /></button>
          <button className="icon-button saved-toggle" type="button" aria-label={saved ? t.unsave : t.saved} onClick={() => setSaved((value) => !value)}><Bookmark size={17} fill={saved ? "currentColor" : "none"} aria-hidden="true" /></button>
          <div className="header-dropdown language-dropdown">
            <button className="language-toggle" type="button" aria-label={`${t.language}: ${language.toUpperCase()}`} aria-expanded={languageOpen} onClick={() => { setLanguageOpen((open) => !open); setCartOpen(false); }}><span>{language.toUpperCase()}</span><ChevronDown size={13} /></button>
            {languageOpen && <div className="language-menu" role="menu" aria-label={t.language}>
              <button type="button" role="menuitem" lang="uz" onClick={() => { setLanguage("uz"); setLanguageOpen(false); }}>{t.uzbek} <span>{language === "uz" ? "✓" : ""}</span></button>
              <button type="button" role="menuitem" lang="ru" onClick={() => { setLanguage("ru"); setLanguageOpen(false); }}>{t.russian} <span>{language === "ru" ? "✓" : ""}</span></button>
              <button type="button" role="menuitem" lang="en" onClick={() => { setLanguage("en"); setLanguageOpen(false); }}>{t.english} <span>{language === "en" ? "✓" : ""}</span></button>
            </div>}
          </div>
          <div className="header-dropdown cart-dropdown">
            <button className="cart-toggle" type="button" aria-expanded={cartOpen} onClick={() => { setCartOpen((open) => !open); setLanguageOpen(false); }}><ShoppingBag size={16} aria-hidden="true" /><span>{t.cart}</span><b>{cartCount}</b><ChevronDown size={13} aria-hidden="true" /></button>
            {cartOpen && <section className="cart-popover" aria-label={t.cart}>
              <div className="cart-popover-heading"><strong>{t.cart}</strong><button type="button" aria-label={t.close} onClick={() => setCartOpen(false)}><X size={16} /></button></div>
              {cart.length === 0 ? <div className="cart-empty"><ShoppingBag size={23} /><p>{t.cartEmpty}</p><button type="button" onClick={() => { setScreen("explore"); setCartOpen(false); }}>{t.continueShopping}</button></div> : <>
                <div className="cart-lines">{cart.map(({ book, quantity }) => <article className="cart-line" key={book.id}>
                  <img src={bookImage(book.image)} alt="" />
                  <div className="cart-line-copy"><strong>{bookTitle(book)}</strong><span>{bookCopy(book).author}</span><b>{displayPrice(book.price)}</b><div className="quantity-control"><button type="button" aria-label={t.decrease} onClick={() => updateQuantity(book.id, -1)}><Minus size={12} /></button><span>{quantity}</span><button type="button" aria-label={t.increase} onClick={() => updateQuantity(book.id, 1)}><Plus size={12} /></button></div></div>
                  <button className="remove-cart-item" type="button" aria-label={`${t.remove}: ${bookTitle(book)}`} onClick={() => setCart((items) => items.filter((entry) => entry.book.id !== book.id))}><Trash2 size={15} /><span>{t.remove}</span></button>
                </article>)}</div>
                <div className="cart-total"><span>{t.total}</span><strong>{displayTotal}</strong></div>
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
            <button className="featured-image" type="button" onClick={() => showBookInfo(featuredBook)} aria-label={`${bookTitle(featuredBook)} — ${t.navBookInfo}`}><img src={bookImage(featuredBook.image)} alt={t.featuredBookCover} /></button>
            <span className="featured-badge"><BookOpen size={12} /> {t.fiction}</span>
            <button className="feature-bookmark" type="button" aria-label={saved ? t.unsave : t.saved} onClick={() => setSaved((value) => !value)}><Bookmark size={17} fill={saved ? "currentColor" : "none"} /></button>
            <div className="featured-details"><div className="featured-copy"><span>{t.readersPicks}</span><h2>{bookTitle(featuredBook)}</h2><p>{bookCopy(featuredBook).subtitle} · {bookCopy(featuredBook).author}</p></div><div className="featured-listen"><button type="button" onClick={() => showBookInfo(featuredBook)}><span className="listen-play"><BookOpen size={15} /></span><span><strong>{t.bookInfo}</strong><small>{t.viewBook}</small></span><ArrowRight size={16} /></button></div></div>
          </article>

          <div className="subsection-heading"><div><span className="screen-kicker">{t.readersPicks}</span><h2>{t.popularBooks}</h2></div><button type="button" className="view-all" onClick={() => setScreen("explore")}>{t.exploreAll} <ChevronRight size={15} /></button></div>
          <div className="popular-list">{marketBooks.slice(0, 4).map((book) => <button type="button" className="popular-row" key={book.id} onClick={() => showBookInfo(book)}>
            <img className="popular-thumb" src={bookImage(book.image)} alt="" />
            <span className="popular-copy"><strong>{bookTitle(book)}</strong><small>{bookCopy(book).author}</small><span className="popular-rating">{book.category === "badiiy" ? t.fiction : t.educational}</span></span>
            <ChevronRight className="popular-chevron" size={16} />
          </button>)}</div>

          <div className="home-bottom-callout"><div className="callout-icon"><BookOpen size={17} /></div><div><strong>{t.newBookPrompt}</strong><span>{t.browseCatalog}</span></div><button type="button" onClick={() => setScreen("explore")} aria-label={t.goToMarket}><ArrowRight size={17} /></button></div>

          <section className="instagram-picks" aria-labelledby="instagram-picks-heading">
            <div className="instagram-picks-heading"><div><span className="screen-kicker">{t.instagramPicks}</span><h2 id="instagram-picks-heading">{t.instagramPicksTitle}</h2></div><a href={instagramUrl} target="_blank" rel="noreferrer" aria-label={t.followInstagram}><Instagram size={17} /><ArrowUpRight size={14} /></a></div>
            <div className="instagram-picks-grid">
              <a className="instagram-pick-card" href={instagramUrl} target="_blank" rel="noreferrer"><img src={bookImage("ibook-instagram-1.jpg")} alt={t.instagramPickCaption} /><span><Instagram size={13} /> @ibook.uz · {t.instagramPostLabel}</span></a>
              <a className="instagram-pick-card" href={instagramUrl} target="_blank" rel="noreferrer"><img src={bookImage("ibook-instagram-2.jpg")} alt={t.instagramPickCaption} /><span><Instagram size={13} /> @ibook.uz · {t.instagramPostLabel}</span></a>
            </div>
          </section>

          <section className="store-news" aria-labelledby="store-news-heading">
            <div className="instagram-picks-heading"><div><span className="screen-kicker">{t.newsKicker}</span><h2 id="store-news-heading">{t.newsTitle}</h2></div><Newspaper size={20} aria-hidden="true" /></div>
            <div className="store-news-grid">
              <article className="store-news-card"><span className="store-news-icon"><BookOpen size={16} /></span><div><h3>{t.newsArrivalTitle}</h3><p>{t.newsArrivalBody}</p></div></article>
              <article className="store-news-card"><span className="store-news-icon"><ShoppingBag size={16} /></span><div><h3>{t.newsOrderTitle}</h3><p>{t.newsOrderBody}</p></div></article>
              <article className="store-news-card"><span className="store-news-icon"><MapPin size={16} /></span><div><h3>{t.newsShopsTitle}</h3><p>{t.newsShopsBody}</p></div></article>
            </div>
          </section>
        </section>}

        {screen === "explore" && <section className="explore-screen" aria-labelledby="explore-heading">
          <div className="page-title-row explore-title-row"><div><span className="screen-kicker">{t.exploreKicker}</span><h1 id="explore-heading">{t.exploreTitle}</h1></div><a className="text-link" href={instagramUrl} target="_blank" rel="noreferrer">{t.instagramLink} <ArrowUpRight size={14} /></a></div>
          <div className="category-chips" role="group" aria-label={t.exploreTitle}>{marketCategories.map((category) => <button type="button" key={category.id} className={activeCategory === category.id ? "category-chip is-active" : "category-chip"} onClick={() => setActiveCategory(category.id)} aria-pressed={activeCategory === category.id}>{t[category.key]}</button>)}</div>
          {search && <p className="search-summary">“{search}” {visibleBooks.length} {t.searchCount}</p>}
          <div className="market-grid">{visibleBooks.map((book) => <article className="market-book-card" key={book.id}>
            <button className="market-art" type="button" onClick={() => showBookInfo(book)} aria-label={`${bookTitle(book)} — ${t.navBookInfo}`}><img src={bookImage(book.image)} alt={`${bookTitle(book)} ${t.bookCover}`} /><span className="market-audio-mark"><BookOpen size={13} /></span></button>
            <div className="market-card-copy"><button type="button" className="market-title" onClick={() => showBookInfo(book)}>{bookTitle(book)}</button><span className="market-author">{t.tabAuthor}: {bookCopy(book).author}</span><div className="market-buy-row"><strong>{displayPrice(book.price)}</strong><button type="button" className="buy-button" onClick={() => addToCart(book)}>{t.addToCart}</button></div></div>
          </article>)}</div>
          {visibleBooks.length === 0 && <div className="empty-search"><Search size={20} /><p>{search ? t.emptySearch : t.emptyCategory}</p></div>}
          <div className="market-note"><span><BookOpen size={16} /></span><p>{t.availability} <a href={instagramUrl} target="_blank" rel="noreferrer">{t.storeInstagram}</a>.</p></div>
        </section>}

        {screen === "book-info" && <section className="book-info-screen" aria-labelledby="book-info-heading">
          <div className="book-info-topline"><button type="button" className="back-button" onClick={() => setScreen("explore")}><ArrowLeft size={17} /> <span>{t.navExplore}</span></button><span className="screen-kicker">{t.bookInfo}</span><button className="icon-button detail-bookmark" type="button" onClick={() => setSaved((value) => !value)} aria-label={saved ? t.unsave : t.saved}><Bookmark size={19} fill={saved ? "currentColor" : "none"} /></button></div>
          <div className="book-info-layout">
            <div className="detail-art-wrap"><img className="detail-art" src={bookImage(activeBook.image)} alt={`${bookTitle(activeBook)} ${t.bookCover}`} /><span className="detail-art-caption"><BookOpen size={14} /> {activeBook.publisher}</span></div>
            <div className="book-information">
              <div className="book-name-price"><div><span className="screen-kicker">{categoryLabels[activeBook.category]}</span><h1 id="book-info-heading">{bookTitle(activeBook)}</h1>{bookCopy(activeBook).subtitle && <p className="book-subtitle">{bookCopy(activeBook).subtitle}</p>}<p className="book-byline">{t.tabAuthor}: <strong>{bookCopy(activeBook).author}</strong></p></div><strong className="book-price">{displayPrice(activeBook.price)}</strong></div>
              <div className="book-facts"><div><span>{t.publisher}</span><strong>{activeBook.publisher}</strong></div><div><span>{t.released}</span><strong>{activeBook.editionYear ?? t.askStore}</strong></div><div><span>{t.pages}</span><strong>{activeBook.pageCount ?? t.askStore}</strong></div></div>
              <div className="detail-tabs" role="tablist" aria-label={t.navBookInfo}>{(["Synopsis", "Details", "Author", "Review"] as InfoTab[]).map((tab) => <button role="tab" type="button" key={tab} className={activeTab === tab ? "detail-tab is-active" : "detail-tab"} aria-selected={activeTab === tab} onClick={() => setActiveTab(tab)}>{tabLabels[tab]}</button>)}</div>
              <div className="detail-tab-content" role="tabpanel">
                {activeTab === "Synopsis" && <p>{bookCopy(activeBook).synopsis}</p>}
                {activeTab === "Details" && <p>{bookCopy(activeBook).details}</p>}
                {activeTab === "Author" && <p>{bookCopy(activeBook).authorInfo}</p>}
                {activeTab === "Review" && <p>{bookCopy(activeBook).reviewInfo}</p>}
              </div>
              <div className="book-actions"><button className="start-reading" type="button" onClick={() => addToCart(activeBook)}><ShoppingBag size={15} /> {t.addToCart}</button><a className="play-audio" href={instagramUrl} target="_blank" rel="noreferrer"><Instagram size={15} /> {t.askAboutBook} <ArrowUpRight size={13} /></a></div>
            </div>
          </div>
          <div className="detail-shop-note"><span><MapPin size={15} /></span><p>{t.availability} <a href={instagramUrl} target="_blank" rel="noreferrer">@ibook.uz</a>.</p><button type="button" className="detail-add-button" onClick={() => addToCart(activeBook)}>{t.addToCart} <ShoppingBag size={14} /></button></div>
        </section>}
      </main>

      <footer className="ibook-footer ibook-wrap"><div className="footer-locations" aria-label={t.shopLocations}><MapPin size={14} /><span>{t.locationChilonzor}</span><i /><span>{t.locationChorsu}</span></div><a href={instagramUrl} target="_blank" rel="noreferrer"><Instagram size={15} /> @ibook.uz <ArrowUpRight size={13} /></a></footer>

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
            <div className="checkout-summary">{cart.map(({ book, quantity }) => <div key={book.id}><span>{bookTitle(book)} × {quantity}</span><strong>{displayPrice(book.price)}</strong></div>)}<div className="checkout-grand-total"><span>{t.total}</span><strong>{displayTotal}</strong></div></div>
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

    </div>
  );
}
