import ItemList from "@/shared/ItemList/ItemList";

function PackingList({ items, onItemsChange }) {
  return (
    <ItemList
      title="Packing List"
      hintText="Add an item to pack"
      titleIcon={"\u{1F392}"}
      items={items}
      onItemsChange={onItemsChange}
    />
  );
}

export default PackingList;
