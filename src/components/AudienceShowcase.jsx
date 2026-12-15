import { AUDIENCES } from '../data/catalog';
import { TRANSLATIONS } from '../i18n/translations';

export default function AudienceShowcase({ lang, activeAudience, onSelectAudience }) {
  const t = TRANSLATIONS[lang].audiences;

  const handlePick = (id) => {
    onSelectAudience(id);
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

        <div className="audience-grid">
          {AUDIENCES.map((aud) => {
            const copy = t.items[aud.id] || aud;
            return (
              <button
                key={aud.id}
                type="button"
                className={`audience-card ${activeAudience === aud.id ? 'active' : ''}`}
                onClick={() => handlePick(aud.id)}
              >
                <div className="audience-card-media">
                  <img src={aud.image} alt={copy.title} />
                </div>
                <div className="audience-card-body">
                  <h3>{copy.title}</h3>
                  <span>{copy.subtitle}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
