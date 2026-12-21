import "./CreatePicnic.scss";
import FoodAndDrinks from "./subcomponents/FoodAndDrinks/FoodAndDrinks";
import PicnicDetails from "./subcomponents/PicnicDetails/PicnicDetails";
import ThemeAndPalette from "./subcomponents/ThemeAndPalette/ThemeAndPalette";
import PackingList from "./subcomponents/PackingList/PackingList";
import Activities from "./subcomponents/Activities/Activities";
import GuestList from "./subcomponents/GuestList/GuestList";

function CreatePicnic() {
  return (
    <main className="create-picnic-container">
      <h2 className="create-picnic-text">Create Picnic</h2>
      
      <PicnicDetails />

      <div className="theme-activities-layout">
        <ThemeAndPalette />
        <Activities />
      </div>

      <div className="paired-sections">
        <FoodAndDrinks />
        <PackingList />
      </div>

      <GuestList />

      <div className="button-container">
        <button className="round-button cancel-button">Cancel</button>
        <button className="round-button save-button">Save Picnic</button>
      </div>
    </main>
  );
}

export default CreatePicnic;
