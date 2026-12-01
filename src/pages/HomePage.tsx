import { useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, BookOpen, Check, Heart, Plus, Search, ShieldCheck, Sparkles, Star, Trash2, Truck } from "lucide-react";
import { BOOKS, formatSom } from "@/data/books";
import { useStore, useStoreCopy } from "@/lib/store-context";

const categoryKeys = ["classics", "fiction", "psychology", "business", "children", "history"] as const;

export function HomePage() {
  const { language, copy } = useStoreCopy();
  const { addToCart, cart, cartCount, clearCart, removeFromCart } = useStore();
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [addedBookId, setAddedBookId] = useState("");
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [orderName, setOrderName] = useState("");
  const [orderPhone, setOrderPhone] = useState("");
  const [orderAddress, setOrderAddress] = useState("");
  const [orderNote, setOrderNote] = useState("");
  const [orderStatus, setOrderStatus] = useState<"idle" | "sending" | "success" | "error" | "not-configured" | "empty">("idle");

  const filteredBooks = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase();
    return BOOKS.filter((book) => {
      const matchesCategory = activeCategory === "all" || book.category === activeCategory;
      const matchesQuery = !query || `${book.title[language]} ${book.author} ${copy.genreNames[book.category as keyof typeof copy.genreNames] ?? ""}`
        .toLocaleLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, copy.genreNames, language, searchQuery]);

  async function handleOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!cart.length) {
      setOrderStatus("empty");
      return;
    }
    if (import.meta.env.PROD) {
      setOrderStatus("not-configured");
      return;
    }
    setOrderStatus("sending");
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: orderName,
          phone: orderPhone,
          address: orderAddress,
          note: orderNote,
          language,
          items: cart.map(({ book, quantity }) => ({
            id: book.id,
            title: book.title[language],
            author: book.author,
            quantity,
          })),
          website: "",
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok) {
        setOrderStatus("success");
        clearCart();
        setOrderName("");
        setOrderPhone("");
        setOrderAddress("");
        setOrderNote("");
      } else if (result?.code === "telegram_not_configured") {
        setOrderStatus("not-configured");
      } else {
        setOrderStatus("error");
      }
    } catch {
      setOrderStatus("error");
    }
  }

  function handleAdd(bookId: string) {
    const book = BOOKS.find((item) => item.id === bookId);
    if (!book) return;
    addToCart(book);
    setAddedBookId(book.id);
    window.setTimeout(() => setAddedBookId(""), 1800);
  }

  return (
    <div className="store-app">
      <section className="store-hero" aria-labelledby="store-hero-title">
        <div className="store-container store-hero-inner">
          <div className="store-hero-copy">
            <p className="store-eyebrow"><span />{copy.heroTag}</p>
            <h1 className="store-hero-title" id="store-hero-title">{copy.heroTitle}</h1>
            <p className="store-hero-description">{copy.heroBody}</p>
            <a href="#catalog" className="store-button store-button-light">
              {copy.heroCta}<ArrowDown size={16} strokeWidth={2} />
            </a>
            <div className="store-hero-caption">
              <span className="store-caption-rule" />
              <span>{copy.heroNote}</span>
            </div>
          </div>
          <div className="store-hero-art" aria-label={`${copy.picks}: ${BOOKS[0].title[language]}`}>
            <div className="store-hero-orbit" />
            <div className="store-hero-book-shadow" />
            <div className="store-hero-book" data-cover="sunset">
              <span className="store-cover-mark">BIRLIK · KLASSIKA</span>
              <span className="store-cover-title">{BOOKS[0].title[language]}</span>
              <span className="store-cover-author">{BOOKS[0].author}</span>
              <span className="store-cover-emblem">B</span>
            </div>
            <div className="store-hero-pick"><Sparkles size={15} />{copy.picks}</div>
            <div className="store-hero-bookmark"><BookOpen size={18} /></div>
          </div>
        </div>
        <div className="store-hero-bottomline"><span>01</span><span /><span>03</span></div>
      </section>

      <section className="store-service-strip" aria-label="Do‘kon afzalliklari">
        <div className="store-container store-service-inner">
          <div><Truck size={18} /><span>{copy.freeDelivery}</span></div>
          <span className="store-strip-separator" />
          <div><ShieldCheck size={18} /><span>{copy.promiseOne}</span></div>
          <span className="store-strip-separator" />
          <div><Heart size={17} /><span>{copy.promiseThree}</span></div>
        </div>
      </section>

      <section className="store-genres" id="new-arrivals">
        <div className="store-container">
          <div className="store-section-heading store-center-heading">
            <p className="store-section-eyebrow">{copy.genresEyebrow}</p>
            <h2>{copy.genresTitle}</h2>
          </div>
          <div className="store-genre-list">
            {categoryKeys.map((category, index) => (
              <button
                type="button"
                className="store-genre-card"
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span className={`store-genre-number genre-tone-${index + 1}`}>0{index + 1}</span>
                <span className="store-genre-name">{copy.genreNames[category]}</span>
                <ArrowRight size={16} className="store-genre-arrow" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="store-catalog" id="catalog">
        <div className="store-container">
          <div className="store-catalog-heading">
            <div className="store-section-heading">
              <p className="store-section-eyebrow">{copy.catalogEyebrow}</p>
              <h2>{copy.catalogTitle}</h2>
            </div>
            <label className="store-search">
              <Search size={18} />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={copy.searchPlaceholder}
                aria-label={copy.searchPlaceholder}
              />
            </label>
          </div>

          <div className="store-catalog-layout">
            <aside className="store-sidebar" aria-label={copy.genresTitle}>
              <p className="store-sidebar-label">{copy.genresEyebrow}</p>
              <button
                type="button"
                className={activeCategory === "all" ? "store-sidebar-link is-active" : "store-sidebar-link"}
                onClick={() => setActiveCategory("all")}
              >
                <span>{copy.all}</span><span>{BOOKS.length}</span>
              </button>
              {categoryKeys.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={activeCategory === category ? "store-sidebar-link is-active" : "store-sidebar-link"}
                  onClick={() => setActiveCategory(category)}
                >
                  <span>{copy.genreNames[category]}</span>
                  <span>{BOOKS.filter((book) => book.category === category).length.toString().padStart(2, "0")}</span>
                </button>
              ))}
              <div className="store-sidebar-note">
                <Sparkles size={17} />
                <p>{copy.heroNote}</p>
              </div>
            </aside>

            <div className="store-book-grid-wrap">
              <div className="store-mobile-filters" aria-label={copy.genresTitle}>
                {["all", ...categoryKeys].map((category) => (
                  <button
                    type="button"
                    key={category}
                    className={activeCategory === category ? "is-active" : ""}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category === "all" ? copy.all : copy.genreNames[category]}
                  </button>
                ))}
              </div>
              <div className="store-results-count">
                <span>{filteredBooks.length.toString().padStart(2, "0")} {copy.resultCount}</span>
                <span className="store-results-line" />
                <span>2026</span>
              </div>
              {filteredBooks.length > 0 ? (
                <div className="store-book-grid">
                  {filteredBooks.map((book, index) => (
                    <article className="store-book-card" key={book.id}>
                      <div className="store-book-image-wrap">
                        <div className="store-book-art" data-cover={book.cover}>
                          <span className="store-book-cover-label">BIRLIK · {copy.genreNames[book.category as keyof typeof copy.genreNames] ?? copy.catalogLink}</span>
                          <span className="store-book-cover-title">{book.title[language]}</span>
                          <span className="store-book-cover-author">{book.author}</span>
                          <span className="store-book-cover-sigil">{index % 2 === 0 ? "✳" : "✦"}</span>
                        </div>
                        {book.badge && <span className="store-book-badge">{book.badge[language]}</span>}
                          <button
                            type="button"
                            className={favoriteIds.includes(book.id) ? "store-save-button is-saved" : "store-save-button"}
                            aria-label={`${copy.favorite}: ${book.title[language]}`}
                            aria-pressed={favoriteIds.includes(book.id)}
                            onClick={() => setFavoriteIds((ids) => ids.includes(book.id) ? ids.filter((id) => id !== book.id) : [...ids, book.id])}
                          >
                          <Heart size={17} strokeWidth={1.8} />
                        </button>
                      </div>
                      <div className="store-book-info">
                        <div className="store-book-meta">
                          <span>{copy.genreNames[book.category as keyof typeof copy.genreNames]}</span>
                          <span className="store-rating"><Star size={13} fill="currentColor" />{book.rating}</span>
                        </div>
                        <h3>{book.title[language]}</h3>
                        <p className="store-book-author">{book.author}</p>
                        <div className="store-book-buy-row">
                          <strong>{formatSom(book.price, copy.currency)}</strong>
                          <button
                            type="button"
                            className="store-add-button"
                            aria-label={`${copy.add}: ${book.title[language]}`}
                            onClick={() => handleAdd(book.id)}
                          >
                            {addedBookId === book.id ? <Check size={17} /> : <Plus size={17} />}
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="store-no-results"><Search size={22} /><p>{copy.noResults}</p></div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="store-about" id="about">
        <div className="store-container store-about-inner">
          <div className="store-about-stamp"><BookOpen size={28} strokeWidth={1.4} /><span>BIRLIK<br />BOOKS</span></div>
          <div className="store-about-copy">
            <p className="store-section-eyebrow">{copy.whyEyebrow}</p>
            <h2>{copy.whyTitle}</h2>
            <p>{copy.whyBody}</p>
          </div>
          <div className="store-promises">
            <div><span>01</span><p><strong>{copy.promiseOne}</strong><small>{copy.promiseOneBody}</small></p></div>
            <div><span>02</span><p><strong>{copy.promiseTwo}</strong><small>{copy.promiseTwoBody}</small></p></div>
            <div><span>03</span><p><strong>{copy.promiseThree}</strong><small>{copy.promiseThreeBody}</small></p></div>
          </div>
        </div>
      </section>

      <section className="store-order" id="order">
        <div className="store-container store-order-inner">
          <div>
            <p className="store-section-eyebrow">{copy.orderEyebrow}</p>
            <h2>{copy.orderTitle}</h2>
            <p className="store-order-description">{copy.orderBody}</p>
            <div className="store-order-reassurance"><ShieldCheck size={17} /><span>{copy.promiseTwo}</span></div>
          </div>
          <form className="store-order-form" onSubmit={handleOrder}>
            <div className="store-order-summary">
              <div className="store-order-summary-heading"><strong>{copy.orderItems}</strong><span>{cartCount}</span></div>
              {cart.length ? (
                <>
                  <div className="store-order-items">
                    {cart.map(({ book, quantity }) => (
                      <div className="store-order-item" key={book.id}>
                        <span className="store-order-item-name">{book.title[language]} <small>× {quantity}</small></span>
                        <span>{formatSom(book.price * quantity, copy.currency)}</span>
                        <button type="button" className="store-order-remove" aria-label={`${copy.remove}: ${book.title[language]}`} title={copy.remove} onClick={() => removeFromCart(book.id)}><Trash2 size={14} /><span>{copy.remove}</span></button>
                      </div>
                    ))}
                  </div>
                  <div className="store-order-total"><span>{copy.cartTotal}</span><strong>{formatSom(cart.reduce((sum, item) => sum + item.book.price * item.quantity, 0), copy.currency)}</strong></div>
                </>
              ) : (
                <p className="store-order-empty">{copy.orderEmptyCart}</p>
              )}
            </div>
            <div className="store-order-fields">
              <label>{copy.orderName}<input autoComplete="name" required maxLength={80} value={orderName} onChange={(event) => setOrderName(event.target.value)} placeholder={copy.orderNamePlaceholder} /></label>
              <label>{copy.orderPhone}<input autoComplete="tel" type="tel" inputMode="tel" required maxLength={40} value={orderPhone} onChange={(event) => setOrderPhone(event.target.value)} placeholder={copy.orderPhonePlaceholder} /></label>
              <label className="store-order-wide">{copy.orderAddress}<input autoComplete="street-address" required maxLength={240} value={orderAddress} onChange={(event) => setOrderAddress(event.target.value)} placeholder={copy.orderAddressPlaceholder} /></label>
              <label className="store-order-wide">{copy.orderNote}<textarea maxLength={500} rows={2} value={orderNote} onChange={(event) => setOrderNote(event.target.value)} placeholder={copy.orderNotePlaceholder} /></label>
            </div>
            <input className="store-honey" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button type="submit" className="store-button store-button-green" disabled={!cartCount || orderStatus === "sending"}>
              {orderStatus === "sending" ? copy.orderSending : <>{copy.placeOrder}<ArrowRight size={16} /></>}
            </button>
            {orderStatus !== "idle" && orderStatus !== "sending" && (
              <p className={`store-order-status is-${orderStatus}`} role="status" aria-live="polite">
                {orderStatus === "success" ? copy.orderSuccess
                  : orderStatus === "not-configured" ? copy.orderNotConfigured
                    : orderStatus === "empty" ? copy.orderEmptyCart
                      : copy.orderError}
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="store-footer">
        <div className="store-container">
          <div className="store-footer-main">
            <div className="store-footer-brand">
              <Link to="/" aria-label="Birlik Books bosh sahifasi"><img src={`${import.meta.env.BASE_URL}birlik-books-logo.png`} alt="Birlik Books" /></Link>
              <p>{copy.footerAbout}</p>
            </div>
            <div className="store-footer-column"><strong>{copy.footerLinks}</strong><a href="#catalog">{copy.nav[0]}</a><a href="#new-arrivals">{copy.nav[1]}</a><a href="#about">{copy.nav[2]}</a></div>
            <div className="store-footer-column"><strong>{copy.footerSupport}</strong><a href="mailto:hello@birlikbooks.uz">{copy.contact}</a><a href="#delivery">{copy.delivery}</a><a href="https://www.instagram.com/birlikbooks/" target="_blank" rel="noreferrer">Instagram <ArrowRight size={13} /></a></div>
            <div className="store-footer-note"><span>READ MORE,</span><span>FEEL MORE.</span><ArrowRight size={22} /></div>
          </div>
          <div className="store-footer-bottom"><span>© 2026 BIRLIK BOOKS. {copy.copyright}</span><span>TASHKENT · UZBEKISTAN</span></div>
        </div>
      </footer>
      <div className="store-live-message" role="status" aria-live="polite">
        {addedBookId ? copy.savedToast : ""}
      </div>
    </div>
  );
}
