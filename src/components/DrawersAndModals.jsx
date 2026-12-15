import { useState, useEffect } from 'react';
import { X, MessageCircle, Search, Heart } from 'lucide-react';
import { BRAND_INFO, PRODUCTS } from '../data/catalog';
import { TRANSLATIONS } from '../i18n/translations';

export function QuickViewModal({ lang, product, onClose }) {
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || 'Free Size');
  const [note, setNote] = useState('');
  const t = TRANSLATIONS[lang].modals;

  useEffect(() => {
    if (product?.sizes?.length) {
      setSelectedSize(product.sizes[0]);
      setNote('');
    }
  }, [product]);

  if (!product) return null;

  const handleWhatsAppInquire = () => {
    const extra = note.trim() ? `\nNote: ${note.trim()}` : '';
    const msg = `Hello LIBAS Fashion! I am interested in:\n• ${product.title} (${product.audienceLabel} · ${product.category})\n• Preferred Size: ${selectedSize}${extra}\n\nPlease share availability and pricing.`;
    window.open(
      `https://wa.me/${BRAND_INFO.whatsappPrimary}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="backdrop backdrop-center" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="icon-btn"
          onClick={onClose}
          aria-label="Close quick view"
          style={{ position: 'absolute', top: 14, right: 14, zIndex: 5 }}
        >
          <X size={18} />
        </button>

        <div style={{ background: 'var(--bg-ivory-warm)', minHeight: 360 }}>
          <img
            src={product.image}
            alt={product.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center top',
              borderRadius: 'var(--radius-lg) 0 0 var(--radius-lg)',
            }}
          />
        </div>

        <div style={{ padding: '32px 28px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <span className="eyebrow">
            {product.audienceLabel} · {product.category}
          </span>
          <h3 className="serif-title" style={{ fontSize: '2rem' }}>
            {product.title}
          </h3>
          <p style={{ fontSize: '0.86rem', color: 'var(--accent-rose)', fontWeight: 600 }}>
            {product.fabric}
          </p>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
            {product.description}
          </p>

          <div>
            <span
              style={{
                display: 'block',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: 8,
              }}
            >
              {t.preferredSize}
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`pill-btn ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="quick-note"
              style={{
                display: 'block',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: 6,
              }}
            >
              {t.optionalNote}
            </label>
            <input
              id="quick-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t.notePlaceholder}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-subtle)',
                fontSize: '0.88rem',
              }}
            />
          </div>

          <div style={{ marginTop: 'auto', paddingTop: 10 }}>
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={handleWhatsAppInquire}
            >
              <MessageCircle size={16} /> {t.inquireWhatsapp}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SearchModal({ lang, isOpen, onClose, onApplySearch }) {
  const [query, setQuery] = useState('');
  const t = TRANSLATIONS[lang].modals;
  if (!isOpen) return null;

  const suggestions = ['Saree', 'Anarkali', 'Kurta', 'Kids', 'Lehenga', 'Cosmetics', 'Elders'];

  const submit = (val) => {
    onApplySearch(val);
    onClose();
    const el = document.getElementById('collections');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="backdrop backdrop-center" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(580px, 100%)',
          background: 'var(--bg-ivory)',
          borderRadius: 'var(--radius-lg)',
          padding: 28,
          boxShadow: 'var(--shadow-elevated)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h3 className="serif-title" style={{ fontSize: '1.6rem' }}>
            {t.searchTitle}
          </h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search">
            <X size={18} />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit(query);
          }}
          style={{ display: 'flex', gap: 10 }}
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            autoFocus
            style={{
              flex: 1,
              padding: '13px 18px',
              borderRadius: 'var(--radius-pill)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.94rem',
            }}
          />
          <button type="submit" className="btn btn-primary">
            <Search size={16} /> {t.searchBtn}
          </button>
        </form>

        <div style={{ marginTop: 18 }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: 8 }}>
            {t.popularSearches}
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {suggestions.map((tag) => (
              <button key={tag} type="button" className="pill-btn" onClick={() => submit(tag)}>
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function WishlistModal({ lang, isOpen, onClose, wishlistIds, onToggleWishlist }) {
  const t = TRANSLATIONS[lang].modals;
  if (!isOpen) return null;
  const items = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  const shareSavedOnWhatsApp = () => {
    const list = items.map((i, idx) => `${idx + 1}. ${i.title} (${i.audienceLabel})`).join('\n');
    const msg = `Hello LIBAS Fashion! Here are the looks I saved from your website:\n\n${list}\n\nCould you share availability and details?`;
    window.open(
      `https://wa.me/${BRAND_INFO.whatsappPrimary}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="backdrop backdrop-center" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(620px, 100%)',
          maxHeight: '85vh',
          overflowY: 'auto',
          background: 'var(--bg-ivory)',
          borderRadius: 'var(--radius-lg)',
          padding: 28,
          boxShadow: 'var(--shadow-elevated)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <h3 className="serif-title" style={{ fontSize: '1.7rem' }}>
            {t.savedTitle} ({items.length})
          </h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close saved looks">
            <X size={18} />
          </button>
        </div>

        {items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 16px', color: 'var(--text-muted)' }}>
            <Heart size={32} style={{ margin: '0 auto 10px', opacity: 0.45 }} />
            <p>{t.savedEmpty}</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 14 }}>
            {items.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: 12,
                  background: 'var(--bg-surface)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: 64, height: 80, objectFit: 'cover', objectPosition: 'center top', borderRadius: 8 }}
                />
                <div style={{ flex: 1 }}>
                  <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem' }}>
                    {item.title}
                  </strong>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    {item.audienceLabel} · {item.category}
                  </div>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => onToggleWishlist(item.id)}
                  aria-label="Remove from saved looks"
                >
                  <X size={15} />
                </button>
              </div>
            ))}

            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: 8 }}
              onClick={shareSavedOnWhatsApp}
            >
              <MessageCircle size={16} /> {t.shareSaved}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
