import ItemList from "@/shared/ItemList/ItemList";

function FoodAndDrinks({ items, onItemsChange }) {
  return (
    <ItemList
      title="Food & Drinks"
      hintText="Add a food or drink"
      titleIcon={"\u{1F96A}"}
      items={items}
      onItemsChange={onItemsChange}
    />
  );
}

export default FoodAndDrinks;
