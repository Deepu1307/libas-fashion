import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import AudienceShowcase from './components/AudienceShowcase';
import CatalogSection from './components/CatalogSection';
import OccasionsSection from './components/OccasionsSection';
import HeritageSection from './components/HeritageSection';
import StoreInstagramSection from './components/StoreInstagramSection';
import Footer from './components/Footer';
import AmbientMusicPlayer from './components/AmbientMusicPlayer';
import {
  QuickViewModal,
  SearchModal,
  WishlistModal,
} from './components/DrawersAndModals';
import { BRAND_INFO } from './data/catalog';
import { TRANSLATIONS } from './i18n/translations';

const PATH_TO_AUDIENCE = {
  '/': 'all',
  '/collections': 'all',
  '/women': 'women',
  '/men': 'men',
  '/girls': 'girls',
  '/boys': 'boys',
  '/elders': 'seniors',
  '/cosmetics': 'beauty',
};

const AUDIENCE_TO_PATH = {
  all: '/collections',
  women: '/women',
  men: '/men',
  girls: '/girls',
  boys: '/boys',
  seniors: '/elders',
  beauty: '/cosmetics',
};

export default function App() {
  const [lang, setLang] = useState('en');
  const [activeAudience, setActiveAudience] = useState(
    () => PATH_TO_AUDIENCE[window.location.pathname] || 'all'
  );
  const [activeOccasion, setActiveOccasion] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlist, setWishlist] = useState(['lf-w-01']);

  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const initialPath = window.location.pathname;
    if (initialPath !== '/' && PATH_TO_AUDIENCE[initialPath]) {
      setTimeout(() => {
        const el = document.getElementById('collections');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }

    const onPopState = () => {
      const next = PATH_TO_AUDIENCE[window.location.pathname] || 'all';
      setActiveAudience(next);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleSelectAudience = (audienceId, { updateUrl = true } = {}) => {
    setActiveAudience(audienceId);
    if (updateUrl) {
      const nextPath = AUDIENCE_TO_PATH[audienceId] || '/collections';
      if (window.location.pathname !== nextPath) {
        window.history.pushState({}, '', nextPath);
      }
    }
  };

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallPwa = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    setInstallPrompt(null);
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const t = TRANSLATIONS[lang];

  return (
    <>
      <Header
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'hi' : 'en'))}
        activeAudience={activeAudience}
        onSelectAudience={handleSelectAudience}
        wishlistCount={wishlist.length}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        canInstallPwa={Boolean(installPrompt)}
        onInstallPwa={handleInstallPwa}
      />

      <main>
        <Hero
          lang={lang}
          onExploreAll={() => {
            handleSelectAudience('all');
            setActiveOccasion('All');
            const el = document.getElementById('collections');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <AudienceShowcase
          lang={lang}
          activeAudience={activeAudience}
          onSelectAudience={handleSelectAudience}
        />

        <CatalogSection
          lang={lang}
          activeAudience={activeAudience}
          onSelectAudience={handleSelectAudience}
          activeOccasion={activeOccasion}
          onSelectOccasion={setActiveOccasion}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          wishlist={wishlist}
          onToggleWishlist={toggleWishlist}
          onQuickView={setQuickViewProduct}
        />

        <OccasionsSection
          lang={lang}
          onSelectOccasion={(occ) => {
            handleSelectAudience('all');
            setActiveOccasion(occ);
          }}
        />

        <HeritageSection lang={lang} />

        <StoreInstagramSection lang={lang} />
      </main>

      <Footer lang={lang} onSelectAudience={handleSelectAudience} />

      <AmbientMusicPlayer lang={lang} />

      <a
        href={`https://wa.me/${BRAND_INFO.whatsappPrimary}?text=${encodeURIComponent(
          'Hello LIBAS Fashion! I would like to inquire about your collections.'
        )}`}
        target="_blank"
        rel="noreferrer"
        className="floating-concierge"
      >
        <MessageCircle size={18} />
        {t.chatOnWhatsapp}
      </a>

      <QuickViewModal
        lang={lang}
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />

      <SearchModal
        lang={lang}
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onApplySearch={setSearchQuery}
      />

      <WishlistModal
        lang={lang}
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlistIds={wishlist}
        onToggleWishlist={toggleWishlist}
      />
    </>
  );
}
