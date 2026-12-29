
import { useEffect } from "react";
import { Route, Routes, useLocation, Navigate } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Blog from "./pages/Blog.jsx";
import Content from "./pages/Content.jsx";
import Admin from "./pages/Admin.jsx";
import TrainingPage from "./pages/TrainingPage.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import SiteFooter from "./components/SiteFooter.jsx";

const trainingPages = [
  { slug: "solar-installation-training" },
  { slug: "mw-solar-training" },
  { slug: "bess-training" },
  { slug: "practical-solar-training" },
];

export default function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = decodeURIComponent(hash.slice(1));

      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="w-full min-w-0">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/blog"
            element={
              <div className="blog-page mx-auto max-w-6xl px-[5%] py-10">
                <Blog />
              </div>
            }
          />

          <Route
            path="/admin"
            element={
              <div className="mx-auto max-w-6xl px-[5%] py-10">
                <Admin />
              </div>
            }
          />

          {/* Training pages */}
          {trainingPages.map(({ slug }) => (
            <Route
              key={slug}
              path={`/${slug}`}
              element={<TrainingPage slug={slug} />}
            />
          ))}

          {/* SIMP Awards: correct WordPress URL */}
          <Route path="/awards" element={<Content />} />

          {/* Redirect old URL to the correct URL */}
          <Route
            path="/simp-awards"
            element={<Navigate to="/awards/" replace />}
          />

          {/* All remaining WordPress content pages */}
          <Route
            path="*"
            element={
              <div className="mx-auto max-w-6xl px-[5%] py-10">
                <Content />
              </div>
            }
          />
        </Routes>
      </main>

      <SiteFooter />
    </div>
  );
}
