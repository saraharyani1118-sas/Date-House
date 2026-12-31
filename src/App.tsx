import { useEffect, useState } from 'react';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PRODUCTS } from './data/products';
import { AboutPage } from './pages/AboutPage';
import { CatalogPage } from './pages/CatalogPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import type { PageRoute, Product, ProductCategory } from './types/catalog';

interface ParsedHash {
  route: PageRoute;
  productSlug?: string;
}

function parseHash(): ParsedHash {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw || raw === 'beranda') return { route: 'home' };
  if (raw === 'katalog') return { route: 'catalog' };
  if (raw === 'tentang-kami') return { route: 'about' };
  if (raw === 'faq') return { route: 'faq' };
  if (raw === 'kontak') return { route: 'contact' };
  if (raw.startsWith('produk/')) {
    const slug = raw.slice('produk/'.length);
    return { route: 'detail', productSlug: slug };
  }
  return { route: 'home' };
}

function routeToHash(route: PageRoute, productSlug?: string): string {
  switch (route) {
    case 'catalog':
      return '#/katalog';
    case 'about':
      return '#/tentang-kami';
    case 'faq':
      return '#/faq';
    case 'contact':
      return '#/kontak';
    case 'detail':
      return productSlug ? `#/produk/${productSlug}` : '#/katalog';
    case 'home':
    default:
      return '#/';
  }
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseHash().route);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'Semua'>('Semua');
  const [activeProduct, setActiveProduct] = useState<Product>(() => {
    const parsed = parseHash();
    if (parsed.route === 'detail' && parsed.productSlug) {
      const found = PRODUCTS.find((p) => p.slug === parsed.productSlug);
      if (found) return found;
    }
    return PRODUCTS[0];
  });

  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseHash();
      if (parsed.route === 'detail' && parsed.productSlug) {
        const found = PRODUCTS.find((p) => p.slug === parsed.productSlug);
        if (found) {
          setActiveProduct(found);
          setRoute('detail');
          window.scrollTo({ top: 0, behavior: 'auto' });
          return;
        }
        setRoute('catalog');
        return;
      }
      setRoute(parsed.route);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (nextRoute: PageRoute) => {
    setRoute(nextRoute);
    const nextHash = routeToHash(nextRoute, activeProduct.slug);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (category: ProductCategory) => {
    setSelectedCategory(category);
    navigate('catalog');
  };

  const handleViewDetail = (product: Product) => {
    setActiveProduct(product);
    setRoute('detail');
    const nextHash = routeToHash('detail', product.slug);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3E9] text-[#40291F]">
      <Header activeRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            onNavigate={navigate}
            onSelectCategory={handleSelectCategory}
            onViewDetail={handleViewDetail}
          />
        )}

        {route === 'catalog' && (
          <CatalogPage
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onViewDetail={handleViewDetail}
          />
        )}

        {route === 'detail' && (
          <ProductDetailPage
            product={activeProduct}
            onBackToCatalog={() => navigate('catalog')}
            onViewDetail={handleViewDetail}
          />
        )}

        {route === 'about' && <AboutPage onNavigate={navigate} />}
        {route === 'faq' && <FaqPage />}
        {route === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} onSelectCategory={handleSelectCategory} />
      <FloatingWhatsApp hideOnMobile={route === 'detail'} />
    </div>
  );
}
