import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Hud } from "./components/Hud";
import { Nav } from "./components/Nav";
import Home from "./pages/Home";
import CaseStudy from "./pages/CaseStudy";
import { getLenis } from "./scroll/lenisStore";
import { useSmoothScroll } from "./scroll/useSmoothScroll";

function RouteScroll() {
  const { pathname } = useLocation();

  useEffect(() => {
    const lenis = getLenis();
    const hash = window.location.hash;
    const target = hash ? document.querySelector(hash) : null;

    if (target instanceof HTMLElement) {
      if (lenis) lenis.scrollTo(target, { immediate: true });
      else target.scrollIntoView();
      return;
    }

    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  useSmoothScroll();

  return (
    <BrowserRouter>
      <Hud />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/:id" element={<CaseStudy />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <RouteScroll />
    </BrowserRouter>
  );
}