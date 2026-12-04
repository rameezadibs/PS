import { useLocation, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { FloatingWhatsAppButton } from '../components/FloatingWhatsAppButton';

export function MainLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToBrief = () => {
    if (location.pathname === '/') {
      const ctaEl = document.getElementById('cta') || document.getElementById('site-footer');
      if (ctaEl) {
        ctaEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate('/#cta');
  };

  return (
    <div id="top" className="flex min-h-screen flex-col bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-obsidian focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-canvas"
      >
        Skip to main content
      </a>

      <Navbar onOpenBrief={scrollToBrief} />

      <main id="main-content" className="flex-1 pt-16 lg:pt-20">
        {children}
      </main>

      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
