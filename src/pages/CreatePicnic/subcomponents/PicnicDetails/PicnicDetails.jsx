import "./PicnicDetails.scss";
import { useRef } from "react";
import CalendarIcon from "@/assets/calendar-regular-full.svg";
import ClockIcon from "@/assets/clock-regular-full.svg";
import LocationIcon from "@/assets/location-dot-solid-full.svg";
import Banner from "@/shared/Banner/Banner";

function getTodayDateString() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${today.getFullYear()}-${month}-${day}`;
}

// title, date, time, location, are input props from parent component CreatePicnic
// the other methods are what we call in this child component to update the inputs
function PicnicDetails({
  title,
  date,
  time,
  location,
  onTitleChange,
  onDateChange,
  onTimeChange,
  onLocationChange,
}) {
  const todayDate = getTodayDateString();
  const dateError =
    date && date < todayDate ? "Picnic date cannot be in the past." : "";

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
    <section className="gingham picnic-details-frame">
      <div className="picnic-info-container">
        <h3>{"\u{1F4D2}"} Picnic Details</h3>
        {dateError && <Banner type="error" message={dateError} />}
        <div className="picnic-title-field">
          <label className="picnic-title-label" htmlFor="picnic-title">
            Picnic title{" "}
            <span className="required-indicator" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="picnic-title"
            name="title"
            type="text"
            placeholder="Enter a picnic title"
            required={true}
            pattern=".*\S.*"
            title="Enter at least one non-whitespace character."
            value={title}
            onChange={(event) => onTitleChange(event.target.value)}
          />
        </div>

        <div className="picnic-detail-fields">
          <div className="picnic-date-time-fields">
            <div className="round-container">
              <input
                // Ref to the date input
                ref={dateInputRef}
                id="picnic-date"
                name="date"
                type="date"
                aria-label="Picnic date"
                // doesn't make sense to use a day passed the current!
                min={todayDate}
                value={date}
                onChange={(event) => onDateChange(event.target.value)}
              />
              <button
                type="button"
                className="icon-button"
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

            <div className="round-container">
              <input
                // Ref to the time input
                ref={timeInputRef}
                id="picnic-time"
                name="time"
                type="time"
                aria-label="Picnic time"
                value={time}
                onChange={(event) => onTimeChange(event.target.value)}
              />
              <button
                type="button"
                className="icon-button"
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

          <div className="round-container">
            <input
              id="picnic-location"
              name="location"
              type="text"
              placeholder="City or park, e.g. Paris"
              aria-label="Picnic location"
              value={location}
              onChange={(event) => onLocationChange(event.target.value)}
            />
            <img
              src={LocationIcon}
              alt="location-picker"
              className="picnic-detail-icon"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default PicnicDetails;
