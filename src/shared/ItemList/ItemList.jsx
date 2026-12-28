import "./ItemList.scss";
import { useState } from "react";
import plusIcon from "@/assets/plus-solid-full.svg";
import trashcanIcon from "@/assets/trash-can-solid-full.svg";

// to define inputs in components, we just pass them in the function name as params
function ItemList({
  title,
  hintText,
  titleIcon,
  items,
  onItemsChange,
  itemIcon,
  addButtonIcon = plusIcon,
}) {
  const [inputValue, setInputValue] = useState("");

  function addItem() {
    const item = inputValue.trim();
    if (item === "") {
      return;
    }

    onItemsChange([...items, item]);
    setInputValue("");
  }

  function handleInputKeyDown(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      addItem();
    }
  }

  function onDeleteItem(indexToDelete) {
    // Delete by index so duplicate item names do not remove each other.
    onItemsChange(items.filter((_, index) => index !== indexToDelete));
  }

  return (
    <section className="section-container item-list">
      <h3>
        <span aria-hidden="true">{titleIcon}</span> {title}
      </h3>

      <div className="item-list-content">
        <div className="item-list-add-controls">
          <div className="round-container">
            <input
              name="item"
              placeholder={hintText}
              aria-label={hintText}
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              onKeyDown={handleInputKeyDown}
            />
          </div>
          <button
            type="button"
            className="item-list-add-button round-button"
            aria-label={`Add to ${title}`}
            onClick={addItem}
          >
            <img className="button-icon-size" src={addButtonIcon} alt="" />
          </button>
        </div>

        {items.length > 0 && (
          <ul
            className={`item-list-items${itemIcon ? " item-list-items-with-icon" : ""}`}
          >
            {items.map((item, index) => (
              <li
                key={`${item}-${index}`}
                className="round-container item-list-item"
              >
                <div className="item-list-item-content">
                  <div className="item-list-item-label">
                    {itemIcon && (
                      <span className="item-list-item-icon" aria-hidden="true">
                        <img src={itemIcon} alt="" />
                      </span>
                    )}
                    <span className="item-list-item-name">{item}</span>
                  </div>
                  <button
                    type="button"
                    className="icon-button"
                    aria-label={`Remove ${item}`}
                    onClick={() => onDeleteItem(index)}
                  >
                    <img className="trash-can-icon" src={trashcanIcon} alt="" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default ItemList;
