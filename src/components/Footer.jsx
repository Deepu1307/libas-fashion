import { Instagram, MapPin, Phone, MessageCircle, ExternalLink } from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';
import { TRANSLATIONS } from '../i18n/translations';

export default function Footer({ lang, onSelectAudience }) {
  const t = TRANSLATIONS[lang].footer;
  const navT = TRANSLATIONS[lang].nav;

  const jumpAudience = (id) => {
    onSelectAudience(id);
    const el = document.getElementById('collections');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <img
                src="/images/uploaded/emblem-hat.jpg"
                alt="Libas Fashion Crest"
                className="brand-emblem"
              />
              <div>
                <strong
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.6rem',
                    color: 'var(--accent-gold-light)',
                  }}
                >
                  LIBAS FASHION
                </strong>
                <div style={{ fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                  {TRANSLATIONS[lang].brandTagline}
                </div>
              </div>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-on-dark-muted)', lineHeight: 1.7 }}>
              {t.about}
            </p>
          </div>

          <div>
            <h4 className="footer-heading">{t.collectionsHeading}</h4>
            <div className="footer-links">
              <button type="button" style={{ background: 'none', border: 'none', textAlign: 'left', color: 'inherit', cursor: 'pointer' }} onClick={() => jumpAudience('women')}>{navT.women}</button>
              <button type="button" style={{ background: 'none', border: 'none', textAlign: 'left', color: 'inherit', cursor: 'pointer' }} onClick={() => jumpAudience('men')}>{navT.men}</button>
              <button type="button" style={{ background: 'none', border: 'none', textAlign: 'left', color: 'inherit', cursor: 'pointer' }} onClick={() => jumpAudience('girls')}>{navT.girls} &amp; {navT.boys}</button>
              <button type="button" style={{ background: 'none', border: 'none', textAlign: 'left', color: 'inherit', cursor: 'pointer' }} onClick={() => jumpAudience('seniors')}>{navT.seniors}</button>
              <button type="button" style={{ background: 'none', border: 'none', textAlign: 'left', color: 'inherit', cursor: 'pointer' }} onClick={() => jumpAudience('beauty')}>{navT.beauty}</button>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">{t.storeHeading}</h4>
            <div className="footer-links">
              <a href={BRAND_INFO.mapsUrl} target="_blank" rel="noreferrer">
                <MapPin size={13} style={{ display: 'inline', marginRight: 6 }} />
                {lang === 'hi' ? 'बाज़ार रोड, नया टोला, जगदीशपुर' : 'Bazar Road, Naya Tola, Jagdishpur'}
              </a>
              <a href={`tel:+91${BRAND_INFO.phones[0]}`}>
                <Phone size={13} style={{ display: 'inline', marginRight: 6 }} />
                +91 {BRAND_INFO.phones[0]} / {BRAND_INFO.phones[1]}
              </a>
              <a href={BRAND_INFO.instagramUrl} target="_blank" rel="noreferrer">
                <Instagram size={13} style={{ display: 'inline', marginRight: 6 }} />
                {BRAND_INFO.instagramHandle}
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">{t.vipHeading}</h4>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-on-dark-muted)', marginBottom: 16 }}>
              {t.vipDesc}
            </p>
            <a
              href={BRAND_INFO.whatsappChannelUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-gold"
              style={{ width: '100%' }}
            >
              <MessageCircle size={16} /> {t.vipJoinChannel} <ExternalLink size={14} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {t.copyright}</span>
          <span>{t.bottomTagline}</span>
          <span>
            {t.devPrefix}{' '}
            <a
              href="https://tech.maagroup.shop/"
              target="_blank"
              rel="noreferrer"
              style={{
                color: 'var(--accent-gold-light)',
                fontWeight: 600,
                textDecoration: 'underline',
                textUnderlineOffset: '3px',
              }}
            >
              {t.devLabel}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
