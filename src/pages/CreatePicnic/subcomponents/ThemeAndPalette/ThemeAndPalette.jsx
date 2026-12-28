import "./ThemeAndPalette.scss";
import { useState } from "react";
import { themes } from "../../../../constants/color-themes";
import ChevronDownIcon from "@/assets/chevron-down-solid-full.svg";
import ChevronUpIcon from "@/assets/chevron-up-solid-full.svg";

function ThemeAndPalette({ selectedThemeId, isEditing, onThemeChange }) {
  const [expandThemes, setExpandThemes] = useState(!isEditing);

  return (
    <section
      className={`section-container theme-palette-section${expandThemes ? "" : " theme-palette-section-collapsed"}`}
    >
      <div className="theme-palette-heading">
        <h3>{"\u{1F3A8}"} Theme & Palette</h3>
        <button
          type="button"
          className="theme-palette-toggle"
          aria-label={
            expandThemes
              ? "Collapse theme and palette options"
              : "Expand theme and palette options"
          }
          aria-expanded={expandThemes}
          aria-controls={expandThemes ? "theme-options" : undefined}
          onClick={() => setExpandThemes((expanded) => !expanded)}
        >
          <span>{expandThemes ? "Collapse All" : "Show All"}</span>
          <img
            className="button-icon-size"
            src={expandThemes ? ChevronUpIcon : ChevronDownIcon}
            alt=""
            aria-hidden="true"
          />
        </button>
      </div>

      {/* grid layout for the themes */}
      {expandThemes && (
        <div id="theme-options" className="theme-options">
          {themes.map((theme) => {
            // for each theme, create
            // a clickable card
            const isSelected = theme.id === selectedThemeId;

            const primaryColor = theme.colors.primary;
            const backgroundColor = theme.colors.background;
            const accentColor = theme.colors.accent;
            const secondaryColor = theme.colors.secondary;
            const textColor = theme.colors.text;

            const paletteColors = [
              primaryColor,
              backgroundColor,
              accentColor,
              secondaryColor,
              textColor,
            ];

            return (
              <button
                key={theme.id}
                type="button"
                className={
                  isSelected
                    ? "theme-option theme-option-selected" // selected theme gets a bold border
                    : "theme-option"
                }
                style={{ "--theme-primary": primaryColor }} // sets the variable --theme-primary for the css file to consume
                aria-pressed={isSelected} // indicates whether the button is currently selected
                onClick={() => onThemeChange(theme.id)}
              >
                <div className="theme-icon" aria-hidden="true">
                  {theme.emoji}
                </div>

                <div className="theme-option-description-container">
                  <span className="theme-name">{theme.name}</span>
                  <span className="theme-description">{theme.description}</span>
                </div>
                {isSelected && (
                  <svg className="theme-icon-check" aria-hidden="true">
                    <use href="CircleCheckIcon" fill="currentColor" />
                  </svg>
                )}

                <div
                  className="theme-palette"
                  aria-label={`${theme.name} color palette`}
                >
                  {paletteColors.map((color) => (
                    // the style sets the color of each div
                    <div
                      key={color}
                      className="color"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      )}

      <span aria-live="polite">
        Selected option:&nbsp;
        <span className="selected-theme">
          {themes.find((theme) => theme.id === selectedThemeId)?.name}
        </span>
      </span>
    </section>
  );
}

export default ThemeAndPalette;
