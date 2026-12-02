import { useEffect, useState } from 'react';
import { Footer, Header } from './commons';
import { MainPage } from './pages/MainPage';
import { SubPage, type SubPageKey } from './pages/SubPage';

type AppRoute = '/' | '/lodge' | '/shala' | '/cellar';

function normalizeRoute(pathname: string): AppRoute {
  if (pathname === '/lodge' || pathname === '/shala' || pathname === '/cellar') {
    return pathname;
  }
  return '/';
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    normalizeRoute(window.location.pathname),
  );

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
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
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const subPageKey: SubPageKey | null =
    route === '/' ? null : (route.slice(1) as SubPageKey);

  return (
    <div id="top">
      <Header
        variant={route === '/' ? 'kv' : 'default'}
        onLogoClick={() => navigate('/')}
      />
      {subPageKey ? (
        <SubPage page={subPageKey} onBackHome={() => navigate('/')} />
      ) : (
        <MainPage onNavigate={navigate} />
      )}
      <Footer onLogoClick={() => navigate('/')} />
    </div>
  );
}

export default App;
