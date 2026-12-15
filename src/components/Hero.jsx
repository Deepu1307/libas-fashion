import { ArrowRight, Sparkles, MapPin } from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';
import { TRANSLATIONS } from '../i18n/translations';

export default function Hero({ lang, onExploreAll }) {
  const t = TRANSLATIONS[lang].hero;

  return (
    <section id="top" className="hero-section">
      <div className="hero-ornament" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">
            <Sparkles size={14} />
            {t.eyebrow}
          </span>

          <h1 className="serif-title">
            {t.titleStart}
            <em>{t.titleEm}</em>
            {t.titleEnd}
          </h1>

          <p className="hero-subtitle">{t.subtitle}</p>

          <div className="hero-cta-row">
            <button type="button" className="btn btn-gold" onClick={onExploreAll}>
              {t.exploreCta} <ArrowRight size={16} />
            </button>
            <a
              href={BRAND_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-light"
            >
              <MapPin size={15} /> {t.visitCta}
            </a>
          </div>

          <div className="hero-pillars">
            <div className="hero-pillar">
              <strong>{t.pillar1Title}</strong>
              <span>{t.pillar1Sub}</span>
            </div>
            <div className="hero-pillar">
              <strong>{t.pillar2Title}</strong>
              <span>{t.pillar2Sub}</span>
            </div>
            <div className="hero-pillar">
              <strong>{t.pillar3Title}</strong>
              <span>{t.pillar3Sub}</span>
            </div>
          </div>
        </div>

        <div className="hero-visual-stack">
          <div className="hero-main-frame">
            <img
              src="/images/uploaded/model-pink-suit.jpg"
              alt="Libas Fashion Signature Pink Embroidered Anarkali"
            />
          </div>

          <div className="hero-secondary-col">
            <div className="hero-mini-card">
              <img
                src="/images/editorial-men.jpg"
                alt="Libas Fashion Menswear Kurta & Nehru Jacket"
              />
              <div className="hero-mini-caption">{t.miniMen}</div>
            </div>
            <div className="hero-mini-card">
              <img
                src="/images/editorial-kids.jpg"
                alt="Libas Fashion Kids Festive Collection"
              />
              <div className="hero-mini-caption">{t.miniKids}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
