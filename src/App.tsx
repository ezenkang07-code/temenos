import { useEffect, useRef, useState, type ComponentType } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { Footer, Header } from './commons';
import { MainPage } from './pages/MainPage';
import { BrandStoryPage, EsgPage, type SubMenuPageProps } from './pages/About';
import { HousePage, ShalaPage, CellarPage } from './pages/Service';
import {
  LodgePage,
  ForestVillaPage,
  StoneVillaPage,
  ValleySuitePage,
} from './pages/Lodge';
import {
  OverviewPage,
  NoticePage,
  PromotionPage,
  InquiryPage,
} from './pages/Info';
import { ReservationPage } from './pages/Reserve';
import { SubPage, type SubPageKey } from './pages/SubPage';

const SUB_MENU_ROUTES: Record<string, ComponentType<SubMenuPageProps>> = {
  '/about/brand-story': BrandStoryPage,
  '/about/esg': EsgPage,
  '/service/house': HousePage,
  '/service/shala': ShalaPage,
  '/service/cellar': CellarPage,
  '/lodge': LodgePage,
  '/lodge/forest-villa': ForestVillaPage,
  '/lodge/stone-villa': StoneVillaPage,
  '/lodge/valley-suite': ValleySuitePage,
  '/info/overview': OverviewPage,
  '/info/notice': NoticePage,
  '/info/promotion': PromotionPage,
  '/info/inquiry': InquiryPage,
  '/reserve': ReservationPage,
};

const LEGACY_SUB_ROUTES = new Set(['/shala', '/cellar']);
const FIXED_HEADER_ROUTES = new Set([
  '/lodge/forest-villa',
  '/lodge/stone-villa',
  '/lodge/valley-suite',
]);

function normalizeRoute(pathname: string): string {
  if (pathname in SUB_MENU_ROUTES || LEGACY_SUB_ROUTES.has(pathname)) {
    return pathname;
  }
  return '/';
}

export function App() {
  const [route, setRoute] = useState<string>(() =>
    normalizeRoute(window.location.pathname),
  );
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      lerp: 0.065,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      syncTouch: true,
      syncTouchLerp: 0.075,
      touchMultiplier: 1.15,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    const nextRoute = normalizeRoute(path);
    if (nextRoute !== route) {
      window.history.pushState({}, '', nextRoute);
      setRoute(nextRoute);
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const SubMenuComponent = SUB_MENU_ROUTES[route];
  const legacySubKey: SubPageKey | null = LEGACY_SUB_ROUTES.has(route)
    ? (route.slice(1) as SubPageKey)
    : null;

  return (
    <div id="top">
      <Header
        variant={route === '/' ? 'kv' : 'default'}
        hideOnScroll={!FIXED_HEADER_ROUTES.has(route)}
        onReserveClick={() => navigate('/reserve')}
        onLogoClick={() => navigate('/')}
        onNavigate={navigate}
      />
      {SubMenuComponent ? (
        <SubMenuComponent
          onBackHome={() => navigate('/')}
          onNavigate={navigate}
        />
      ) : legacySubKey ? (
        <SubPage page={legacySubKey} onBackHome={() => navigate('/')} />
      ) : (
        <MainPage onNavigate={navigate} />
      )}
      <Footer onLogoClick={() => navigate('/')} onNavigate={navigate} />
    </div>
  );
}

export default App;
