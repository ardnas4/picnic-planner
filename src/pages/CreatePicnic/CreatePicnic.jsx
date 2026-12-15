import "./CreatePicnic.scss";
import { useRef } from "react";
import CalendarIcon from "../../assets/calendar-regular-full.svg";
import ClockIcon from "../../assets/clock-regular-full.svg";
import LocationIcon from "../../assets/location-dot-solid-full.svg";

function CreatePicnic() {
  // useRef references the date and time inputs so that we can open the date and time pickers when clicked
  const dateInputRef = useRef(null);
  const timeInputRef = useRef(null);

  // This is necessary because not all browsers support the showPicker() method,
  // so we need to provide a fallback by focusing the input element instead
  function openPicker(input) {
    // checks if the browser supports the showPicker() method, and if it does, it calls it
    if (typeof input.showPicker === "function") {
      try {
        input.showPicker();
      } catch {
        // if not, it focuses the input element instead
        input.focus();
      }
    } else {
      input.focus();
    }
  };

  return (
    <main className="create-picnic-container">
      <h2 className="create-picnic-text">Create a Picnic</h2>

      <div className="gingham gingham-container gingham-container-padding">
        <div className="picnic-info-container">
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

          <div className="picnic-detail-fields">
            <div className="picnic-date-time-fields">
              <div className="picnic-detail-field">
                <input
                  // ref to the date input
                  ref={dateInputRef}
                  id="picnic-date"
                  name="date"
                  type="date"
                  aria-label="Picnic date"
                />
                <button
                  type="button"
                  className="picnic-detail-icon-button"
                  aria-label="Open date picker"
                  // passes in the current value of the dateInputRef
                  // so that the date picker opens with the date set if there already is an input
                  onClick={() => openPicker(dateInputRef.current)}
                >
                  <img
                    src={CalendarIcon}
                    alt="calendar-picker"
                    className="picnic-detail-icon"
                  />
                </button>
              </div>

              <div className="picnic-detail-field">
                {/* // ref to the time input */}
                <input
                  ref={timeInputRef}
                  id="picnic-time"
                  name="time"
                  type="time"
                  aria-label="Picnic time"
                />
                <button
                  type="button"
                  className="picnic-detail-icon-button"
                  aria-label="Open time picker"
                  // passes in the current value of the timeInputRef
                  // so that the time picker opens with the time set if there already is an input
                  onClick={() => openPicker(timeInputRef.current)}
                >
                  <img src={ClockIcon} alt="time-picker" className="picnic-detail-icon" />
                </button>
              </div>
            </div>

            <div className="picnic-detail-field">
              <input
                id="picnic-location"
                name="location"
                type="text"
                placeholder="City or park, e.g. Paris"
                aria-label="Picnic location"
              />
              <img src={LocationIcon} alt="location-picker" className="picnic-detail-icon" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default CreatePicnic;
