import "./Banner.scss";
import xIcon from "@/assets/x-solid-full.svg";

function Banner({ type, picnicTitle, message, onDismiss }) {
  const isError = type === "error";

  return (
    <div
      className={`feedback-banner feedback-banner-${type} round-container`}
      role={isError ? "alert" : "status"}
    >
      <span>
        {picnicTitle && (
          <>
            <span className="bolded-text">{picnicTitle}</span>{" "}
          </>
        )}
        {message}
      </span>
      {onDismiss && (
        <button
          type="button"
          className="feedback-banner-dismiss"
          aria-label="Dismiss notification"
          onClick={onDismiss}
        >
          <img className="button-icon-size" src={xIcon} alt="" />
        </button>
      )}
    </div>
  );
}

export default Banner;
