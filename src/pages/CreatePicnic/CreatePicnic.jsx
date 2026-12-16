import "./CreatePicnic.scss";
import PicnicDetails from "./subcomponents/PicnicDetails/PicnicDetails";
import ThemePalette from "./subcomponents/ThemePalette/ThemePalette";

function CreatePicnic() {
  return (
    <main className="create-picnic-container">
      <h2 className="create-picnic-text">Create a Picnic</h2>
      <PicnicDetails />
      <ThemePalette />
    </main>
  );
}

export default CreatePicnic;
