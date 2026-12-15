import { useState } from "react";
import "./App.scss";
import CreatePicnic from "./pages/CreatePicnic/CreatePicnic.jsx";
import HomePage from "./pages/HomePage/HomePage.jsx";

function App() {
  // State to track whether the user is creating a picnic or not
  const [isCreatingPicnic, setIsCreatingPicnic] = useState(false);

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-content">
          <div
            className="basket-icon gingham"
            aria-label="Basket"
            role="img"
            // if button is clicked, show the CreatePicnic component, otherwise show the main content
            onClick={() => setIsCreatingPicnic(false)}
          >
            <span className="basket-icon-backdrop">
              <span className="basket-icon-emoji">{"\u{1F9FA}"}</span>
            </span>
          </div>
          <div>
            <h1 className="app-title">Basket</h1>
            <span>Picnic Planner</span>
          </div>
        </div>
      </header>

      <div className="page-content">
        {/* if button is clicked, show the CreatePicnic component, otherwise show the home page */}
        {isCreatingPicnic ? (
          <CreatePicnic />
        ) : (
          <HomePage onCreatePicnic={() => setIsCreatingPicnic(true)} />
        )}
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
