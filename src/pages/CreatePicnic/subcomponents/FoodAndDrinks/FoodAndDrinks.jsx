import ItemList from "@/shared/ItemList/ItemList";
import React from "react";

function FoodAndDrinks() {
  const defaultList = ["Sandwiches", "Fresh fruit", "Lemonade"];

  return (
    <ItemList
      title="Food & Drinks"
      hintText="Add a food or drink"
      titleIcon={"\u{1F96A}"}
      initialItems={defaultList}
    />
  );
}

export default FoodAndDrinks;
