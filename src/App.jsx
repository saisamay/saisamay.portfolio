import { useEffect, useRef } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import { NotFound, Projects, Publications } from './pages/Work.jsx';
import { homeDescription, pages, siteUrl } from './site.js';

function Layout() {
  const { pathname: rawPath } = useLocation();
  const pathname = rawPath.replace(/\/+$/, '') || '/';
  const main = useRef(null);
  const previousPath = useRef(pathname);
  const page = pages.find(({ path }) => path === pathname);

  useEffect(() => {
    const title = page ? `${page.label} | Sai Samay` : pathname === '/' ? 'Sai Samay | Software Developer' : 'Page not found | Sai Samay';
    const description = page?.description ?? (pathname === '/' ? homeDescription : 'This portfolio page could not be found.');
    const url = `${siteUrl}${pathname}`;

    document.title = title;
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[property="og:title"]').content = title;
    document.querySelector('meta[property="og:description"]').content = description;
    document.querySelector('meta[property="og:url"]').content = url;
    document.querySelector('link[rel="canonical"]').href = url;

    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    }
  }, [page, pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader key={pathname} />
      <main id="main-content" ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <SiteFooter />
    </>
  );
}

export default function App() {
  return <BrowserRouter><Layout /></BrowserRouter>;
}
