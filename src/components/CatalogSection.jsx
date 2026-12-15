import { Heart, Eye, MessageCircle } from 'lucide-react';
import { PRODUCTS, BRAND_INFO } from '../data/catalog';
import { TRANSLATIONS } from '../i18n/translations';

export default function CatalogSection({
  lang,
  activeAudience,
  onSelectAudience,
  activeOccasion,
  onSelectOccasion,
  searchQuery,
  onClearSearch,
  wishlist,
  onToggleWishlist,
  onQuickView,
}) {
  const t = TRANSLATIONS[lang].catalog;

  const audienceTabs = [
    { id: 'all', label: t.audienceTabs.all },
    { id: 'women', label: t.audienceTabs.women },
    { id: 'men', label: t.audienceTabs.men },
    { id: 'girls', label: t.audienceTabs.girls },
    { id: 'boys', label: t.audienceTabs.boys },
    { id: 'seniors', label: t.audienceTabs.seniors },
    { id: 'beauty', label: t.audienceTabs.beauty },
  ];

  const occasionTabs = ['All', 'Festive', 'Everyday', 'Heritage'];

  const filtered = PRODUCTS.filter((p) => {
    const matchAudience = activeAudience === 'all' || p.audience === activeAudience;
    const matchOccasion = activeOccasion === 'All' || p.occasion === activeOccasion;
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.audienceLabel.toLowerCase().includes(q) ||
      p.fabric.toLowerCase().includes(q);
    return matchAudience && matchOccasion && matchQuery;
  });

  const openWhatsAppForProduct = (product) => {
    const msg = `Hello LIBAS Fashion! I saw "${product.title}" (${product.audienceLabel} · ${product.category}) on your website. Could you share availability, sizes, and store details?`;
    window.open(
      `https://wa.me/${BRAND_INFO.whatsappPrimary}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section id="collections" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">{t.eyebrow}</span>
            <h2 className="serif-title">{t.title}</h2>
          </div>
          <p>{t.subtitle}</p>
        </div>

        <div className="filter-toolbar">
          <div className="filter-pills" role="tablist" aria-label="Filter by audience">
            {audienceTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`pill-btn ${activeAudience === tab.id ? 'active' : ''}`}
                onClick={() => onSelectAudience(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="filter-pills" role="tablist" aria-label="Filter by occasion">
            {occasionTabs.map((occ) => (
              <button
                key={occ}
                type="button"
                className={`pill-btn ${activeOccasion === occ ? 'active' : ''}`}
                onClick={() => onSelectOccasion(occ)}
              >
                {t.occasionTabs[occ]}
              </button>
            ))}
          </div>
        </div>

        {searchQuery && (
          <div
            style={{
              marginBottom: 24,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              fontSize: '0.9rem',
              color: 'var(--text-secondary)',
            }}
          >
            <span>
              {t.showingFor} <strong>&ldquo;{searchQuery}&rdquo;</strong> ({filtered.length})
            </span>
            <button type="button" className="pill-btn" onClick={onClearSearch}>
              {t.clearSearch}
            </button>
          </div>
        )}

        {filtered.length === 0 ? (
          <div
            style={{
              padding: '56px 24px',
              textAlign: 'center',
              background: 'var(--bg-ivory-warm)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <h3 className="serif-title" style={{ fontSize: '1.8rem', marginBottom: 8 }}>
              {t.noResultsTitle}
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 18 }}>
              {t.noResultsDesc}
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onSelectAudience('all');
                onSelectOccasion('All');
                onClearSearch();
              }}
            >
              {t.showAll}
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {filtered.map((product) => {
              const isSaved = wishlist.includes(product.id);
              return (
                <article key={product.id} className="product-card">
                  <div className="product-media">
                    <img src={product.image} alt={product.title} />
                    <span className="product-tag">{product.tag}</span>
                    <button
                      type="button"
                      className={`wishlist-float ${isSaved ? 'saved' : ''}`}
                      aria-label={isSaved ? 'Remove from saved looks' : 'Save look'}
                      onClick={() => onToggleWishlist(product.id)}
                    >
                      <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
                    </button>

                    <div className="product-quick-bar">
                      <button
                        type="button"
                        className="quick-action-btn"
                        onClick={() => onQuickView(product)}
                      >
                        <Eye size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
                        {t.detailsBtn}
                      </button>
                      <button
                        type="button"
                        className="quick-action-btn primary"
                        onClick={() => openWhatsAppForProduct(product)}
                      >
                        <MessageCircle size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
                        {t.whatsappBtn}
                      </button>
                    </div>
                  </div>

                  <div className="product-info">
                    <span className="product-meta">
                      {product.audienceLabel} · {product.category}
                    </span>
                    <h3 className="product-title">{product.title}</h3>
                    <p className="product-fabric">{product.fabric}</p>
                    <div className="product-price-row">
                      <span className="price-now" style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                        {t.availableInStore} · {product.sizes.join(', ')}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
