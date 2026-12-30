import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import ScrollToHash from "@/components/ScrollToHash";
import Index from "./pages/Index.tsx";
const Blog = lazy(() => import("./pages/Blog.tsx"));
const BlogPost = lazy(() => import("./pages/BlogPost.tsx"));
const Estatisticas = lazy(() => import("./pages/Estatisticas.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));

const BlogAds = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!pathname.startsWith("/blog")) return;
    if (document.querySelector('script[src*="adsbygoogle"]')) return;
    const script = document.createElement("script");
    script.async = true;
    script.crossOrigin = "anonymous";
    script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3852156013928327";
    document.head.appendChild(script);
  }, [pathname]);
  return null;
};

const App = () => (
  <HelmetProvider>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ScrollToHash />
      <BlogAds />
      <Suspense fallback={null}><Routes>
        <Route path="/" element={<Index />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/estatisticas-procrastinacao-habitos-disciplina" element={<Estatisticas />} />
        <Route path="*" element={<NotFound />} />
      </Routes></Suspense>
    </BrowserRouter>
  </HelmetProvider>
);

export default App;
