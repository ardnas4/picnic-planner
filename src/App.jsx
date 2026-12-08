import "./App.scss";
import plusIcon from "./assets/plus-solid-full.svg";

function App() {
  return (
    <div className="app">
      <div className="page-content">
        <header className="app-header">
          <div className="basket-icon gingham" aria-label="Basket" role="img">
            &#129530;
          </div>
          <div>
            <h1>Basket</h1>
            <span>Picnic Planner</span>
          </div>
        </header>

        <main>
          <div className="gingham gingham-container">
            <div className="plan-picnic-container">
              <h2 id="plan-picnic-title">
                &#129530; Let's plan a picnic! &#129530;
              </h2>
              <p>
                Pick a spot, check the weather, build the menu and invite your
                friends — all in one basket. &#128522;
              </p>
              <button id="plan-picnic-button">
                <img
                  className="button-icon button-icon-size"
                  src={plusIcon}
                  alt=""
                />
                Create a picnic
              </button>
            </div>
          </div>

          <p className="no-picnics-message">
            There are no planned picnics yet. Create a picnic and we will keep
            it here.
          </p>
        </main>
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
