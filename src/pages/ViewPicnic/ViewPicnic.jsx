import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./ViewPicnic.scss";
import pencilIcon from "@/assets/pencil-solid-full.svg";
import { getPicnics, PicnicStorageError } from "@/services/picnicStorage";
import { activityOptions } from "@/constants/activities";
import { themes } from "@/constants/color-themes";
import { formatPicnicDate, formatPicnicTime } from "@/utils/DateUtils";

function ViewPicnic() {
  const { uuid } = useParams();
  const [{ picnic, storageError }] = useState(() => {
    try {
      const picnic = getPicnics().find(
        (savedPicnic) => savedPicnic.id === uuid,
      );
      return {
        picnic,
        storageError: picnic ? "" : "Picnic cannot be found.",
      };
    } catch (error) {
      if (!(error instanceof PicnicStorageError)) {
        throw error;
      }

      return { picnic: null, storageError: error.message };
    }
  });

  if (storageError) {
    return <p role="alert">{storageError}</p>;
  }

  const theme =
    themes.find((option) => option.id === picnic.theme) ?? themes[0];
  const activityNames = activityOptions
    .filter((activity) => picnic.activities?.includes(activity.id))
    .map((activity) => activity.name);
  const consumables = picnic.consumables ?? [];
  const packingItems = picnic.packingItems ?? [];
  const guestNames = picnic.guestNames ?? [];

  return (
    <main>
      <Link to="/">
        <span className="">&#8592; Back to dashboard</span>
      </Link>
      <div className="picnic-title-container">
        <span
          className="picnic-icon-size"
          role="img"
          aria-label={`${theme.name} icon`}
        >
          {theme.emoji}
        </span>
        <h2 id={`picnic-title-${picnic.id}`}>{picnic.title} Summary</h2>
      </div>

      <div className="summary-body">
        <section className="picnic-details-container">
          <div>
            <span className="bolded-text">{"\u{1F4C6}"} Date:</span>{" "}
            {picnic.date ? formatPicnicDate(picnic.date) : "TBD"}
          </div>
          <div>
            <span className="bolded-text">{"\u{1F550}"} Time:</span>{" "}
            {picnic.time ? formatPicnicTime(picnic.time) : "TBD"}
          </div>
          <div>
            <span className="bolded-text">{"\u{1F4CD}"} Location:</span>{" "}
            {picnic.location || "TBD"}
          </div>
        </section>

        <div className="picnic-overview-grid">
          <section className="section-container">
            <h3>{"\u{1F3A8}"} Theme</h3>
            <p className="picnic-theme-name">{theme.name}</p>
            <p className="picnic-theme-description">{theme.description}</p>
            <div
              role="list"
              className="picnic-theme-colors"
              aria-label={`${theme.name} color palette`}
            >
              {Object.entries(theme.colors).map(([name, color]) => (
                <div
                  key={name}
                  role="listitem"
                  className="picnic-theme-color-item"
                  title={`${name}: ${color}`}
                  aria-label={`${name}: ${color}`}
                >
                  <span
                    className="picnic-theme-color"
                    style={{ backgroundColor: color }}
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="section-container picnic-activities">
            <h3>{"\u{1FA81}"} Activities</h3>
            <p className="picnic-summary-empty">
              {activityNames.length > 0
                ? activityNames.join(", ")
                : "No activities selected"}
            </p>
          </section>
        </div>

        <div className="picnic-summary-list-grid">
          <section className="section-container picnic-summary-list">
            <h3>
              <span aria-hidden="true">{"\u{1F353}"}</span> Food &amp; Drinks
            </h3>
            {consumables.length > 0 ? (
              <ul>
                {consumables.map((item, index) => (
                  <li key={`${item}-${index}`}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="picnic-summary-empty">Nothing added yet</p>
            )}
          </section>

          <section className="section-container picnic-summary-list">
            <h3>
              <span aria-hidden="true">{"\u{1F9FA}"}</span> Packing List
            </h3>
            {packingItems.length > 0 ? (
              <ul>
                {packingItems.map((item, index) => (
                  <li key={`${item}-${index}`}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="picnic-summary-empty">Nothing added yet</p>
            )}
          </section>
        </div>

        <section className="section-container picnic-summary-guests">
          <h3>
            <span aria-hidden="true">{"\u{1F465}"}</span> Guest List
          </h3>
          {guestNames.length > 0 ? (
            <ul className="picnic-summary-guest-tags">
              {guestNames.map((name, index) => (
                <li key={`${name}-${index}`}>{name}</li>
              ))}
            </ul>
          ) : (
            <p className="picnic-summary-empty">No guests added yet</p>
          )}
          <p className="picnic-summary-guest-count">
            {guestNames.length} {guestNames.length === 1 ? "guest" : "guests"}
          </p>
        </section>

        <div className="picnic-edit-actions">
          <Link
            to={`/picnic/${picnic.id}/edit`}
            className="round-button save-button picnic-edit-button"
          >
            Edit Picnic
            <img className="picnic-edit-icon" src={pencilIcon} alt="" />
          </Link>
        </div>
      </div>
    </main>
  );
}

export default ViewPicnic;
