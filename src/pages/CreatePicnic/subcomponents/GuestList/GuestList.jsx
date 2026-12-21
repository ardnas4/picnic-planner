import circleUserIcon from "@/assets/circle-user-solid-full.svg";
import ItemList from "@/shared/ItemList/ItemList";
import AddUserIcon from "@/assets/user-plus-solid-full.svg";

function GuestList() {
  return (
    <ItemList
      title="Guest List"
      hintText="Add a guest"
      titleIcon={"\u{1F465}"}
      itemIcon={circleUserIcon}
      addButtonIcon={AddUserIcon}
    />
  );
}

export default GuestList;
