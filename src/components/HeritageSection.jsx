import { Crown, CheckCircle2 } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';

export default function HeritageSection({ lang }) {
  const t = TRANSLATIONS[lang].heritage;

  return (
    <section id="heritage" className="section section-dark">
      <div className="container heritage-layout">
        <div>
          <span className="eyebrow">
            <Crown size={14} />
            {t.eyebrow}
          </span>

          <h2 className="serif-title" style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.3rem)', margin: '14px 0 18px' }}>
            {t.titleStart}
            <em style={{ color: 'var(--accent-gold-light)' }}>{t.titleEm}</em>
            {t.titleEnd}
          </h2>

          <p style={{ color: 'var(--text-on-dark-muted)', marginBottom: 18, lineHeight: 1.75 }}>
            {t.description}
          </p>

          <div style={{ display: 'grid', gap: 10, margin: '24px 0 30px' }}>
            {t.highlights.map((text) => (
              <div
                key={text}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  fontSize: '0.92rem',
                  color: 'var(--text-on-dark)',
                }}
              >
                <CheckCircle2 size={17} color="var(--accent-gold-light)" />
                <span>{text}</span>
              </div>
            ))}
          </div>

          <div className="emblem-pair">
            <div className="emblem-card">
              <img
                src="/images/uploaded/emblem-model.jpg"
                alt="Libas Fashion Royal Heritage Emblem"
              />
            </div>
            <div className="emblem-card">
              <img
                src="/images/uploaded/emblem-hat.jpg"
                alt="Libas Fashion Chic Boutique Emblem"
              />
            </div>
          </div>
        </div>

        <div className="banner-showcase-grid">
          <div className="banner-frame">
            <img
              src="/images/uploaded/banner-every-you.jpg"
              alt="LIBAS Fashion — Style for Every You Flagship Banner"
            />
          </div>
          <div className="banner-frame">
            <img
              src="/images/uploaded/banner-hindi.jpg"
              alt="लिबास फ़ैशन — बाज़ार रोड नया टोला जगदीशपुर"
            />
          </div>
          <div className="banner-frame">
            <img
              src="/images/uploaded/banner-saree-mannequin.jpg"
              alt="LIBAS Fashion Saree & Festive Showcase"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
