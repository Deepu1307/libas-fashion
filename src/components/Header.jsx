import { useState, useEffect } from 'react';
import { Search, Heart, MessageCircle, Menu, X, MapPin, Languages, Download } from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';
import { TRANSLATIONS } from '../i18n/translations';

export default function Header({
  lang,
  onToggleLang,
  activeAudience,
  onSelectAudience,
  wishlistCount,
  onOpenWishlist,
  onOpenSearch,
  canInstallPwa,
  onInstallPwa,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'all', label: t.nav.all },
    { id: 'women', label: t.nav.women },
    { id: 'men', label: t.nav.men },
    { id: 'girls', label: t.nav.girls },
    { id: 'boys', label: t.nav.boys },
    { id: 'seniors', label: t.nav.seniors },
    { id: 'beauty', label: t.nav.beauty },
  ];

  const handleNavClick = (id) => {
    onSelectAudience(id);
    setMobileOpen(false);
    const el = document.getElementById('collections');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="announcement-bar">
        <span>{t.announcementTagline}</span>
        <span className="announcement-extra">
          <span className="divider">|</span>
          <span>
            <MapPin size={12} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
            {t.announcementAddress}
          </span>
          <span className="divider">|</span>
          <span>{t.announcementCall}</span>
        </span>
      </div>

      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-inner">
          <a
            href="/"
            className="brand-lockup"
            aria-label="Libas Fashion Home"
            onClick={(e) => {
              e.preventDefault();
              if (window.location.pathname !== '/') {
                window.history.pushState({}, '', '/');
              }
              onSelectAudience('all', { updateUrl: false });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <img
              src="/images/uploaded/emblem-model.jpg"
              alt="Libas Fashion Emblem"
              className="brand-emblem"
            />
            <div className="brand-wordmark">
              <strong>LIBAS FASHION</strong>
              <small>{t.brandTagline}</small>
            </div>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-link ${activeAudience === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="pill-btn"
              aria-label="Switch language between English and Hindi"
              onClick={onToggleLang}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '7px 13px',
                fontSize: '0.75rem',
                borderColor: 'var(--border-gold)',
                color: 'var(--bg-plum-deep)',
              }}
            >
              <Languages size={14} />
              {lang === 'en' ? 'हिंदी' : 'EN'}
            </button>

            {canInstallPwa && (
              <button
                type="button"
                className="pill-btn"
                onClick={onInstallPwa}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '7px 13px',
                  fontSize: '0.75rem',
                  background: 'var(--accent-rose-soft)',
                  color: 'var(--accent-rose)',
                  borderColor: 'transparent',
                }}
              >
                <Download size={14} />
                {t.installApp}
              </button>
            )}

            <button
              type="button"
              className="icon-btn"
              aria-label="Search collections"
              onClick={onOpenSearch}
            >
              <Search size={18} />
            </button>

            <button
              type="button"
              className="icon-btn"
              aria-label="Saved Looks"
              onClick={onOpenWishlist}
            >
              <Heart size={18} />
              {wishlistCount > 0 && <span className="badge-count">{wishlistCount}</span>}
            </button>

            <a
              href={`https://wa.me/${BRAND_INFO.whatsappPrimary}?text=${encodeURIComponent(
                'Hello LIBAS Fashion! I would like to know more about your collections.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary header-whatsapp-desktop"
              style={{ padding: '9px 16px', fontSize: '0.75rem' }}
            >
              <MessageCircle size={15} /> {t.whatsappBtn}
            </a>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            style={{
              borderTop: '1px solid var(--border-subtle)',
              background: 'var(--bg-ivory)',
              padding: '16px 24px 22px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px',
            }}
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`pill-btn ${activeAudience === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
