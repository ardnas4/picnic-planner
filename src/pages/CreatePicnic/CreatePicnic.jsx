import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays } from "@fortawesome/free-solid-svg-icons";
import "./CreatePicnic.scss";

function CreatePicnic() {
  return (
    <main className="create-picnic-container">
      <h2 className="create-picnic-text">Create a Picnic</h2>
      <div className="gingham gingham-container">
        <div className="picnic-title-field">
          {/* we use textarea instead of input to allow for multi-line titles, and we set rows={1} to make it look like a single-line input by default */}
          <textarea
            id="picnic-title"
            name="title"
            placeholder="Enter a picnic title"
            rows={1}
            aria-label="Picnic title"
          />
        </div>
        <div className="picnic-date-picker">
          <FontAwesomeIcon
            className="picnic-date-icon"
            icon={faCalendarDays}
            aria-hidden="true"
          />
          <input
            id="picnic-date"
            name="date"
            type="date"
            aria-label="Picnic date"
          />
        </div>
      </div>
    </main>
  );
}

export default CreatePicnic;
