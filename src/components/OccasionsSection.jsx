import { ArrowUpRight } from 'lucide-react';
import { OCCASIONS } from '../data/catalog';
import { TRANSLATIONS } from '../i18n/translations';

export default function OccasionsSection({ lang, onSelectOccasion }) {
  const t = TRANSLATIONS[lang].occasions;

  const handleSelect = (occasion) => {
    onSelectOccasion(occasion);
    const el = document.getElementById('collections');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="section section-warm">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">{t.eyebrow}</span>
            <h2 className="serif-title">{t.title}</h2>
          </div>
          <p>{t.subtitle}</p>
        </div>

        <div className="occasion-grid">
          {OCCASIONS.map((item) => {
            const copy = t.items[item.id] || item;
            return (
              <div
                key={item.id}
                className="occasion-card"
                role="button"
                tabIndex={0}
                onClick={() => handleSelect(item.filterOccasion)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleSelect(item.filterOccasion);
                }}
              >
                <img src={item.image} alt={copy.title} />
                <div className="occasion-overlay">
                  <span className="eyebrow" style={{ color: 'var(--accent-gold-light)' }}>
                    {copy.eyebrow}
                  </span>
                  <h3>{copy.title}</h3>
                  <p>{copy.description}</p>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: 'var(--accent-gold-light)',
                    }}
                  >
                    {t.exploreEdit} <ArrowUpRight size={15} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
