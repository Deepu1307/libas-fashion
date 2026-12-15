import { useState } from 'react';
import { MapPin, Phone, Clock, Instagram, ExternalLink, MessageCircle, Send } from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';
import { TRANSLATIONS } from '../i18n/translations';

export default function StoreInstagramSection({ lang }) {
  const [name, setName] = useState('');
  const [shoppingFor, setShoppingFor] = useState('Women (Sarees / Suits)');
  const [message, setMessage] = useState('');
  const t = TRANSLATIONS[lang].visit;

  const instaTiles = [
    { src: '/images/uploaded/model-pink-suit.jpg', label: 'Festive Suits' },
    { src: '/images/editorial-men.jpg', label: 'Menswear' },
    { src: '/images/editorial-kids.jpg', label: 'Kids & Youth' },
    { src: '/images/editorial-seniors.jpg', label: 'Elder Classics' },
  ];

  const handleWhatsAppForm = (e) => {
    e.preventDefault();
    const text = `Hello LIBAS Fashion!%0AName: ${encodeURIComponent(
      name || 'Guest'
    )}%0ALooking For: ${encodeURIComponent(shoppingFor)}%0AMessage: ${encodeURIComponent(
      message || 'Please share your latest collection details and store timings.'
    )}`;
    window.open(`https://wa.me/${BRAND_INFO.whatsappPrimary}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="visit" className="section section-warm">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">{t.eyebrow}</span>
            <h2 className="serif-title">{t.title}</h2>
          </div>
          <p>{t.subtitle}</p>
        </div>

        <div className="store-grid">
          <div className="store-card">
            <div>
              <span className="eyebrow" style={{ marginBottom: 8 }}>
                {t.showroomEyebrow}
              </span>
              <h3 className="serif-title" style={{ fontSize: '2rem', marginBottom: 20 }}>
                LIBAS Fashion · <span className="hindi-text">{BRAND_INFO.hindiName}</span>
              </h3>

              <div className="store-detail-list" style={{ marginBottom: 24 }}>
                <div className="store-detail-item">
                  <div className="store-detail-icon">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <strong>{t.addressLabel}</strong>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      {BRAND_INFO.addressEn}
                      <br />
                      <span className="hindi-text">{BRAND_INFO.addressHi}</span>
                    </p>
                  </div>
                </div>

                <div className="store-detail-item">
                  <div className="store-detail-icon">
                    <Phone size={18} />
                  </div>
                  <div>
                    <strong>{t.callLabel}</strong>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      <a href={`tel:+91${BRAND_INFO.phones[0]}`}>+91 {BRAND_INFO.phones[0]}</a>
                      {' · '}
                      <a href={`tel:+91${BRAND_INFO.phones[1]}`}>+91 {BRAND_INFO.phones[1]}</a>
                    </p>
                  </div>
                </div>

                <div className="store-detail-item">
                  <div className="store-detail-icon">
                    <Clock size={18} />
                  </div>
                  <div>
                    <strong>{t.hoursLabel}</strong>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      {t.hoursValue}
                    </p>
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleWhatsAppForm}
                style={{
                  background: 'var(--bg-ivory)',
                  padding: 18,
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                  display: 'grid',
                  gap: 10,
                }}
              >
                <strong style={{ fontSize: '0.86rem', color: 'var(--bg-plum-deep)' }}>
                  {t.formTitle}
                </strong>
                <div className="inquiry-row">
                  <input
                    type="text"
                    placeholder={t.namePlaceholder}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-subtle)',
                      fontSize: '0.85rem',
                    }}
                  />
                  <select
                    value={shoppingFor}
                    onChange={(e) => setShoppingFor(e.target.value)}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-subtle)',
                      fontSize: '0.85rem',
                      background: '#fff',
                    }}
                  >
                    <option>Women (Sarees / Suits)</option>
                    <option>Men (Kurtas / Bandhgala)</option>
                    <option>Girls &amp; Boys (Kids Wear)</option>
                    <option>Elders (Classic Wear)</option>
                    <option>Cosmetics &amp; Activewear</option>
                    <option>Full Family Shopping</option>
                  </select>
                </div>
                <input
                  type="text"
                  placeholder={t.msgPlaceholder}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: '0.85rem',
                  }}
                />
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <Send size={15} /> {t.sendWhatsapp}
                </button>
              </form>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <a
                href={BRAND_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                {t.mapsBtn} <ExternalLink size={15} />
              </a>
              <a
                href={`https://wa.me/91${BRAND_INFO.phones[1]}?text=${encodeURIComponent(
                  'Hello LIBAS Fashion! I have an inquiry.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                <MessageCircle size={15} /> WhatsApp ({BRAND_INFO.phones[1]})
              </a>
            </div>
          </div>

          <div className="store-card" style={{ background: 'var(--bg-plum-deep)', color: 'var(--text-on-dark)' }}>
            <div>
              <span className="eyebrow">
                <Instagram size={14} />
                {BRAND_INFO.instagramHandle}
              </span>
              <h3 className="serif-title" style={{ fontSize: '2rem', margin: '8px 0 12px', color: '#fff' }}>
                {t.instaTitle}
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-on-dark-muted)', marginBottom: 20 }}>
                {t.instaDesc}
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: 12,
                }}
              >
                {instaTiles.map((tile) => (
                  <a
                    key={tile.label}
                    href={BRAND_INFO.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      position: 'relative',
                      borderRadius: 'var(--radius-sm)',
                      overflow: 'hidden',
                      aspectRatio: '4 / 3',
                      border: '1px solid rgba(200, 155, 75, 0.3)',
                    }}
                  >
                    <img
                      src={tile.src}
                      alt={tile.label}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        bottom: 6,
                        left: 8,
                        background: 'rgba(25, 10, 23, 0.78)',
                        color: 'var(--accent-gold-light)',
                        padding: '3px 9px',
                        borderRadius: 999,
                        fontSize: '0.68rem',
                        fontWeight: 600,
                      }}
                    >
                      {tile.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <a
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-gold"
              style={{ width: '100%' }}
            >
              <Instagram size={16} /> {t.followBtn}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
