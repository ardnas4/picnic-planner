import { useEffect, useState } from "react";
import "./HomePage.scss";
import plusIcon from "@/assets/plus-solid-full.svg";
import xIcon from "@/assets/x-solid-full.svg";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getPicnics } from "@/services/picnicStorage";
import { themes } from "@/constants/color-themes";
import { formatPicnicDate, formatPicnicTime } from "@/utils/DateUtils";

function HomePage() {
  const location = useLocation(); // use current url location
  const navigate = useNavigate();
  const [showSaveBanner, setShowSaveBanner] = useState(
    () => location.state?.picnicSaved === true,
  );
  const [savedPicnicTitle] = useState(() => location.state?.picnicTitle ?? "");
  const [picnics] = useState(() => {
    return getPicnics() ?? [];
  });

  // runs after React renders, and runs again if
  // any dependencies in the list changes. Kinda like an angular signal
  useEffect(() => {
    if (location.state?.picnicSaved) {
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location.pathname, location.state, navigate]);

  return (
    <main>
      {showSaveBanner && (
        <div className="successful-save-banner round-container">
          <span>
            {savedPicnicTitle ? (
              <>
                <span className="bolded-text">{savedPicnicTitle}</span> was
                successfully saved.
              </>
            ) : (
              "Your picnic has successfully saved."
            )}
          </span>
          <button
            type="button"
            className="banner-x-button"
            aria-label="Dismiss save confirmation"
            onClick={() => setShowSaveBanner(false)}
          >
            <img className="button-icon-size" src={xIcon} alt="" />
          </button>
        </div>
      )}
      <section className="gingham gingham-container gingham-container-padding">
        <div className="plan-picnic-container">
          <h2 className="plan-picnic-title">
            {"\u{1F9FA}"} Let's plan a picnic! {"\u{1F9FA}"}
          </h2>
          <p>
            Pick a spot, check the weather, build the menu and invite your
            friends — all in one basket. {"\u{1F60A}"}
          </p>
          <Link to="/picnic/create" className="plan-picnic-button round-button">
            <img className="button-icon-size" src={plusIcon} alt="" />
            Create a picnic
          </Link>
        </div>
      </section>

      <section>
        <h3 className="planned-picnics-header">Planned Picnics</h3>
        {picnics.length > 0 ? (
          <div className="picnics-container">
            {picnics.map((picnic) => {
              const theme =
                themes.find((option) => option.id === picnic.theme) ??
                themes[0];

              return (
                <Link
                  to={`/picnic/${picnic.id}`}
                  key={picnic.id}
                  className="round-container picnic"
                  aria-labelledby={`picnic-title-${picnic.id}`}
                >
                  <div className="picnic-heading">
                    <span role="img">{theme.emoji}</span>
                    <h4
                      id={`picnic-title-${picnic.id}`}
                      className="picnic-title"
                    >
                      {picnic.title}
                    </h4>
                  </div>
                  <div className="picnic-details">
                    {(picnic.date || picnic.time) && (
                      <span>
                        {[
                          picnic.date ? formatPicnicDate(picnic.date) : "",
                          picnic.time ? formatPicnicTime(picnic.time) : "",
                        ]
                          .filter(Boolean)
                          .join(" at ")}
                      </span>
                    )}
                    {picnic.location && <span>{picnic.location}</span>}
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <p>
            There are no planned picnics yet. Create a picnic and we will keep
            it here.
          </p>
        )}
      </section>
    </main>
  );
}

export default HomePage;
