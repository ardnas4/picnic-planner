import "./CreatePicnic.scss";
import FoodAndDrinks from "./subcomponents/FoodAndDrinks/FoodAndDrinks";
import PicnicDetails from "./subcomponents/PicnicDetails/PicnicDetails";
import ThemeAndPalette from "./subcomponents/ThemeAndPalette/ThemeAndPalette";

function CreatePicnic() {
  return (
    <main className="create-picnic-container">
      <h2 className="create-picnic-text">Create a Picnic</h2>
      <PicnicDetails />
      <ThemeAndPalette />
      <FoodAndDrinks />
    </main>
  );
}

export default CreatePicnic;
