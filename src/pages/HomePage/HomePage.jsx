import "./HomePage.scss";
import plusIcon from "../../assets/plus-solid-full.svg";

function HomePage({ onCreatePicnic }) {
  return (
    <main>
      <div className="gingham gingham-container">
        <div className="plan-picnic-container">
          <h2 className="plan-picnic-title">
            &#129530; Let's plan a picnic! &#129530;
          </h2>
          <p>
            Pick a spot, check the weather, build the menu and invite your
            friends — all in one basket. &#128522;
          </p>
          <button className="plan-picnic-button" onClick={onCreatePicnic}>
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
        There are no planned picnics yet. Create a picnic and we will keep it
        here.
      </p>
    </main>
  );
}

export default HomePage;
