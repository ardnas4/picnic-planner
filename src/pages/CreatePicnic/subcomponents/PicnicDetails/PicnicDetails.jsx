import "./PicnicDetails.scss";
import { useRef } from "react";
import CalendarIcon from "../../../../assets/calendar-regular-full.svg";
import ClockIcon from "../../../../assets/clock-regular-full.svg";
import LocationIcon from "../../../../assets/location-dot-solid-full.svg";

function PicnicDetails() {
  // useRef references the date and time inputs so that we can open the date and time pickers when clicked
  const dateInputRef = useRef(null);
  const timeInputRef = useRef(null);

  // This is necessary because not all browsers support the showPicker() method,
  // so we need to provide a fallback by focusing the input element instead
  function openPicker(input) {
    // Checks if the browser supports the showPicker() method, and if it does, it calls it
    if (typeof input.showPicker === "function") {
      try {
        input.showPicker();
      } catch {
        // If not, it focuses the input element instead
        input.focus();
      }
    } else {
      input.focus();
    }
  }

  return (
    <div className="gingham picnic-details-frame">
      <div className="picnic-info-container">
        <h3>{"\u{1F4D2}"} Picnic Details</h3>
        <div className="picnic-title-field">
          {/* We use textarea instead of input to allow for multi-line titles, and set rows={1} to make it look like a single-line input by default. */}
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
                // Ref to the date input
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
                // Passes the current date input to openPicker so the picker can use its existing value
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
              <input
                // Ref to the time input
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
                // Passes the current time input to openPicker so the picker can use its existing value
                onClick={() => openPicker(timeInputRef.current)}
              >
                <img
                  src={ClockIcon}
                  alt="time-picker"
                  className="picnic-detail-icon"
                />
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
            <img
              src={LocationIcon}
              alt="location-picker"
              className="picnic-detail-icon"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default PicnicDetails;
