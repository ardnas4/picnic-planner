import "./Activities.scss";
import { useState } from "react";
import { activityOptions } from "../../../../constants/activities";

function Activities() {
  const [selectedActivities, setSelectedActivities] = useState([]);

  function toggleActivity(activityId) {
    setSelectedActivities((selected) =>
      selected.includes(activityId)
        ? selected.filter((id) => id !== activityId)
        : [...selected, activityId],
    );
  }

  const selectedActivityNames = activityOptions
    .filter((option) => selectedActivities.includes(option.id))
    .map((option) => option.name);

  return (
    <section className="section-container activities-section">
      <h3>
        <span aria-hidden="true">{"\u{1FA81}"} Activities</span>
      </h3>

      <div className="activity-options">
        {activityOptions.map((option) => {
          const isSelected = selectedActivities.includes(option.id);

          return (
            <button
              type="button"
              className={`round-container activity-option${isSelected ? " activity-option-selected" : ""}`}
              key={option.id}
              aria-pressed={isSelected}
              onClick={() => toggleActivity(option.id)}
            >
              {option.emoji} {option.name}
            </button>
          );
        })}
      </div>

      {selectedActivities.length > 0 && (
        <span aria-live="polite">
          Selected activities:
          <span className="bolded-text">
            {" "}
            {selectedActivityNames.join(", ")}{" "}
          </span>
        </span>
      )}
    </section>
  );
}

export default Activities;
