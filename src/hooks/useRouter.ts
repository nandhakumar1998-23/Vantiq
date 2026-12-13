import { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export interface RouteMatch {
  path: string;
  page: 'home' | 'services' | 'service-detail' | 'solutions' | 'projects' | 'project-detail' | 'about' | 'contact';
  slug?: string;
}

export function matchRoute(pathname: string): RouteMatch {
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/') return { path: '/', page: 'home' };
  if (clean === '/services') return { path: clean, page: 'services' };
  if (clean.startsWith('/services/')) {
    return { path: clean, page: 'service-detail', slug: clean.replace('/services/', '') };
  }
  if (clean === '/solutions') return { path: clean, page: 'solutions' };
  if (clean === '/projects') return { path: clean, page: 'projects' };
  if (clean.startsWith('/projects/')) {
    return { path: clean, page: 'project-detail', slug: clean.replace('/projects/', '') };
  }
  if (clean === '/about') return { path: clean, page: 'about' };
  if (clean === '/contact') return { path: clean, page: 'contact' };

  return { path: '/', page: 'home' };
}

export function useRouter() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname || '/');
      window.scrollTo({ top: 0, behavior: 'auto' });
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const target = to.startsWith('/') ? to : `/${to}`;
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target);
      setPathname(target);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
  }, []);

  return {
    pathname,
    route: matchRoute(pathname),
    navigate,
  };
}
