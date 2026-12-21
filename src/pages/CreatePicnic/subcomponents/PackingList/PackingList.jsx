import ItemList from "@/shared/ItemList/ItemList";

function PackingList() {
  const defaultList = [
    "Picnic blanket",
    "Plates & cups",
    "Napkins",
    "Sunscreen",
    "Trash bags",
  ];

  return (
    <ItemList
      title="Packing List"
      hintText="Add an item to pack"
      titleIcon={"\u{1F392}"}
      initialItems={defaultList}
    />
  );
}

export default PackingList;
