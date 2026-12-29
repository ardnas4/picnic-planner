import { useEffect } from "react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import "./App.scss";
import CreatePicnic from "./pages/CreatePicnic/CreatePicnic.jsx";
import ViewPicnic from "./pages/ViewPicnic/ViewPicnic.jsx";
import HomePage from "./pages/HomePage/HomePage.jsx";

// forces all urls to scroll to top
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <div className="app">
      <ScrollToTop />
      <header className="app-header">
        <div className="app-header-content">
          <Link to="/" className="basket-icon gingham" aria-label="Basket">
            <span className="basket-icon-backdrop">
              <span className="basket-icon-emoji">{"\u{1F9FA}"}</span>
            </span>
          </Link>
          <div>
            <h1 className="app-title">Basket</h1>
            <span>Picnic Planner</span>
          </div>
        </div>
      </header>

      {/* routers to all pages */}
      {/* the page content varies based on the url and component you're trying to display */}
      <div className="page-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/picnic/create" element={<CreatePicnic />} />
          <Route path="/picnic/:uuid/" element={<ViewPicnic />} />
          <Route path="/picnic/:uuid/edit" element={<CreatePicnic />} />

          {/* wildcard route. If you try to navigate to a non-existing route, we replace the path as "/"
          aka the HomePage */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      <footer>
        <span>Created by Sandra Mai</span>
        <a href="https://github.com/ardnas4" target="_blank" rel="noreferrer">
          GitHub
        </a>
      </footer>
    </div>
  );
}

export default App;
