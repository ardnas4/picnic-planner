import "./ThemePalette.scss";
import { useState } from "react";
import { themes } from "../../../../constants/color-themes";
import CircleCheckIcon from "../../../../assets/circle-check-solid-full.svg";

function ThemePalette() {
  // tracks the selected theme id, defaulting to the first theme in the list of themes
  const [selectedThemeId, setSelectedThemeId] = useState(themes[0].id);

  return (
    <div className="theme-palette-container">
      <h3>{"\u{1F3A8}"} Theme & Palette</h3>

      {/* grid layout for the themes */}
      <div className="theme-options">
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
              onClick={() => setSelectedThemeId(theme.id)}
            >
              <div className="theme-option-content">
                <div className="theme-icon" aria-hidden="true">
                  {theme.emoji}
                </div>

                <div className="theme-option-description-container">
                  <span className="theme-name">{theme.name}</span>
                  <span className="theme-description">{theme.description}</span>
                </div>
              </div>

              {/* only shows checkmark if isSelected is true. Thats what the && denotes */}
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
    </div>
  );
}

export default ThemePalette;
