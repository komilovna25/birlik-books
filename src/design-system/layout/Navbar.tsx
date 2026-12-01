import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Menu, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore, useStoreCopy } from "@/lib/store-context";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { cart, cartCount, removeFromCart, setLanguage } = useStore();
  const { language, copy } = useStoreCopy();

  return (
    <>
      <div className="store-promo">{copy.promo}</div>
      <header className="store-header">
        <div className="store-container store-header-inner">
          <Link to="/" className="store-brand" aria-label="Birlik Books bosh sahifasi">
            <img src={`${import.meta.env.BASE_URL}birlik-books-logo.png`} alt="Birlik Kitoblar do‘koni" />
          </Link>

          <nav className="store-desktop-nav" aria-label="Asosiy navigatsiya">
            <Link to="/#catalog">{copy.nav[0]}</Link>
            <Link to="/#new-arrivals">{copy.nav[1]}</Link>
            <Link to="/#about">{copy.nav[2]}</Link>
          </nav>

          <div className="store-header-actions">
            <div className="store-language-switch" aria-label="Tilni tanlang">
              {(["uz", "en", "ru"] as const).map((locale) => (
                <button
                  key={locale}
                  type="button"
                  aria-pressed={language === locale}
                  className={language === locale ? "is-active" : ""}
                  onClick={() => setLanguage(locale)}
                >
                  {locale.toUpperCase()}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="store-cart-button"
              aria-label={`${copy.cart}, ${cartCount}`}
              aria-expanded={cartOpen}
              onClick={() => setCartOpen((open) => !open)}
            >
              <ShoppingBag size={18} strokeWidth={1.8} />
              <span>{copy.cart}</span>
              <span className="store-cart-count">{cartCount}</span>
            </button>
            <button
              type="button"
              className="store-mobile-menu-button"
              aria-label={menuOpen ? "Menyuni yopish" : "Menyuni ochish"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="store-mobile-nav">
            <Link to="/#catalog" onClick={() => setMenuOpen(false)}>{copy.nav[0]}</Link>
            <Link to="/#new-arrivals" onClick={() => setMenuOpen(false)}>{copy.nav[1]}</Link>
            <Link to="/#about" onClick={() => setMenuOpen(false)}>{copy.nav[2]}</Link>
            <div className="store-mobile-languages">
              <span>{language.toUpperCase()}</span>
              {(["uz", "en", "ru"] as const).map((locale) => (
                <button key={locale} type="button" className={language === locale ? "is-active" : ""} aria-pressed={language === locale} onClick={() => setLanguage(locale)}>
                  {locale.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        )}
        {cartOpen && (
          <div className="store-cart-popover">
            <div className="store-cart-popover-heading">
              <strong>{copy.cart}</strong>
              <button type="button" aria-label="Yopish" onClick={() => setCartOpen(false)}>
                <X size={17} />
              </button>
            </div>
            {cart.length === 0 ? (
              <p className="store-cart-empty">{copy.cartEmpty}</p>
            ) : (
              <>
                <div className="store-cart-items">
                  {cart.map(({ book, quantity }) => (
                    <div className="store-cart-item" key={book.id}>
                      <span className="store-cart-item-cover" data-cover={book.cover} aria-hidden="true" />
                      <span className="store-cart-item-name">
                        <strong>{book.title[language]}</strong>
                      <small>{book.author} · {quantity} × {new Intl.NumberFormat("uz-UZ").format(book.price)} {copy.currency}</small>
                      </span>
                      <button type="button" className="store-remove-button" aria-label={`${copy.remove}: ${book.title[language]}`} title={copy.remove} onClick={() => removeFromCart(book.id)}>
                        <Trash2 size={15} />
                        <span>{copy.remove}</span>
                      </button>
                    </div>
                  ))}
                </div>
                <p className="store-cart-total"><span>{copy.cartTotal}</span><strong>{new Intl.NumberFormat("uz-UZ").format(cart.reduce((sum, item) => sum + item.book.price * item.quantity, 0))} {copy.currency}</strong></p>
                <Link to="/#order" className="store-cart-checkout" onClick={() => setCartOpen(false)}>{copy.placeOrder}<ArrowRight size={15} /></Link>
              </>
            )}
          </div>
        )}
      </header>
    </>
  );
}
