import { useEffect, useState } from "react";
import { getNews } from "./api";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import NewsSection from "./components/NewsSection";
import Help from "./components/Help";
import Team from "./components/Team";
import Immigration from "./components/Immigration";
import Contact from "./components/Contact";
import Complaint from "./components/Complaint";
import Footer from "./components/Footer";

export default function App() {
  const [news, setNews] = useState({ europe: [], us: [], lastUpdated: null });
  const [newsError, setNewsError] = useState(false);
  const [showNavigationNotice, setShowNavigationNotice] = useState(false);

  function handleNavigationClick(event) {
    const link = event.target.closest("a.restricted-resource-link");
    if (!link || event.defaultPrevented) return;
    event.preventDefault();
    setShowNavigationNotice(true);
  }

  function returnHome() {
    setShowNavigationNotice(false);
    window.history.replaceState(null, "", window.location.pathname);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  useEffect(() => {
    getNews().then((data) => { setNews(data); setNewsError(false); }).catch(() => setNewsError(true));
  }, []);
  return (
    <div className="app-shell" onClickCapture={handleNavigationClick}>
      <Header />
      <main id="top">
        <Hero /><About />
        <NewsSection id="alerts" band title={<>Crime <span>Briefings</span>: Europe</>} lead="Reading list from primary and specialist sources on organised crime, fraud and trafficking trends across the European Union." items={news.europe} error={newsError} />
        <Help /><Team />
        <Immigration items={news.us} error={newsError} updatedAt={news.lastUpdated} />
        <Contact /><Complaint />
      </main>
      <Footer />
      {showNavigationNotice && (
        <div className="navigation-notice-backdrop" role="presentation">
          <section className="navigation-notice" role="dialog" aria-modal="true" aria-labelledby="navigation-notice-title">
            <p className="navigation-notice-kicker">SABETILAW · NOTICE</p>
            <h2 id="navigation-notice-title">Please contact your attorney through the provided email.</h2>
            <button type="button" onClick={returnHome}>OK</button>
          </section>
        </div>
      )}
    </div>
  );
}
