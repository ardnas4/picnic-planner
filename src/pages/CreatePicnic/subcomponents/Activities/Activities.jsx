import "./Activities.scss";
import { activityOptions } from "../../../../constants/activities";

function Activities({ selectedActivities, onActivitiesChange }) {
  function toggleActivity(activityId) {
    // spits output to the parent. Hey I changed! here's my new value
    onActivitiesChange(
      selectedActivities.includes(activityId)
        ? selectedActivities.filter((id) => id !== activityId)
        : [...selectedActivities, activityId],
    );
  }

  const selectedActivityNames = activityOptions
    .filter((option) => selectedActivities.includes(option.id))
    .map((option) => option.name);

  return (
    <section className="section-container activities-section">
      <h3>{"\u{1FA81}"} Activities</h3>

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
