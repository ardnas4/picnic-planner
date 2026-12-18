import "./FoodAndDrinks.scss";
import { useState } from "react";
import plusIcon from "../../../../assets/plus-solid-full.svg";

function FoodAndDrinks() {
  const [inputValue, setInputValue] = useState("");
  const [addedItems, setAddedItems] = useState([]);

  function onAddItem(event) {
    event.preventDefault();
    const item = inputValue.trim();
    if (item == null || item === "") {
      return;
    }

    setAddedItems((items) => [...items, item]);
    setInputValue("");
  }

  return (
    <div className="section-container">
      <h3>{"\u{1F96A}"} Food & Drinks</h3>

      <div className="food">
        <form className="add-item-container" onSubmit={onAddItem}>
          <div className="round-container">
            <input
              name="title"
              placeholder="Add a food or drink"
              rows={1}
              aria-label="Add a food or drink"
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
            />
          </div>
          <button type="submit" className="add-button round-button">
            <img className="button-icon-size" src={plusIcon} alt="" />
          </button>
        </form>

        {addedItems.map((item, index) => (
          <div key={`${item}-${index}`} className="round-container added-item">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export default FoodAndDrinks;
