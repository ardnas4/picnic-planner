import { useState } from "react";
import "./CreatePicnic.scss";
import FoodAndDrinks from "./subcomponents/FoodAndDrinks/FoodAndDrinks";
import PicnicDetails from "./subcomponents/PicnicDetails/PicnicDetails";
import ThemeAndPalette from "./subcomponents/ThemeAndPalette/ThemeAndPalette";
import PackingList from "./subcomponents/PackingList/PackingList";
import Activities from "./subcomponents/Activities/Activities";
import GuestList from "./subcomponents/GuestList/GuestList";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import {
  getPicnics,
  PicnicStorageError,
  savePicnic,
  updatePicnic,
} from "@/services/picnicStorage";
import Banner from "@/shared/Banner/Banner";
import { themes } from "@/constants/color-themes";

function CreatePicnic() {
  const navigate = useNavigate();
  const { uuid } = useParams(); // pulls uuid param from router
  const isEditing = Boolean(uuid); // using primitive true or false (Boolean) because either you're editing or creating

  // initialPicnic gets defined first, and the rest of the consts
  // after it take its value to help determine the starting values
  // used in the dom, which is rendered in the "return"
  const [picnicLoadResult] = useState(() => {
    if (uuid == null) {
      return { picnic: null, error: "" };
    }

    try {
      return {
        picnic: getPicnics().find((picnic) => picnic.id === uuid) ?? null,
        error: "",
      };
    } catch (error) {
      if (!(error instanceof PicnicStorageError)) {
        throw error;
      }

      return { picnic: null, error: error.message };
    }
  });
  const initialPicnic = picnicLoadResult.picnic;

  // using initial values based on initialPicnic
  const [title, setTitle] = useState(() => initialPicnic?.title ?? "");
  const [date, setDate] = useState(() => initialPicnic?.date ?? "");
  const [time, setTime] = useState(() => initialPicnic?.time ?? "");
  const [location, setLocation] = useState(() => initialPicnic?.location ?? "");
  const [theme, setTheme] = useState(
    () => initialPicnic?.theme ?? themes[0].id, // default theme
  );
  const [activities, setActivities] = useState(
    () => initialPicnic?.activities ?? [],
  );
  const [consumables, setConsumables] = useState(
    () =>
      initialPicnic
        ? (initialPicnic.consumables ?? [])
        : ["Sandwiches", "Fresh fruit", "Lemonade"], // default starter items
  );
  const [packingItems, setPackingItems] = useState(
    () =>
      initialPicnic
        ? (initialPicnic.packingItems ?? [])
        : [
            "Picnic blanket",
            "Plates & cups",
            "Napkins",
            "Sunscreen",
            "Trash bags",
          ], // default starter items
  );
  const [guestNames, setGuestNames] = useState(
    () => initialPicnic?.guestNames ?? [],
  );
  const [saveError, setSaveError] = useState("");

  // the reason why this has to be the last condition checked is because
  // useState hooks aren't allowed to be conditional, so checking this earlier
  // would affect all of the other useStates above this line
  if (picnicLoadResult.error) {
    return (
      <main>
        <Banner type="error" message={picnicLoadResult.error} />
        <Link to="/">Back to dashboard</Link>
      </main>
    );
  }

  if (uuid != null && initialPicnic == null) {
    return <Navigate to="/" replace />;
  }

  function save(event) {
    event.preventDefault();
    setSaveError("");

    const trimmedTitle = title.trim();
    const picnic = {
      title: trimmedTitle,
      date,
      time,
      location: location.trim(),
      theme,
      activities,
      consumables,
      packingItems,
      guestNames,
    };

    try {
      if (uuid != null) {
        updatePicnic(uuid, picnic);
      } else {
        savePicnic(picnic);
      }
    } catch (error) {
      if (!(error instanceof PicnicStorageError)) {
        throw error;
      }

      setSaveError(error.message);
      return;
    }

    if (uuid != null) {
      navigate(`/picnic/${uuid}`, {
        state: { picnicUpdated: true, picnicTitle: trimmedTitle },
      });
    } else {
      navigate("/", {
        state: { picnicSaved: true, picnicTitle: trimmedTitle },
      });
    }
  }

  return (
    <main>
      <form className="create-picnic-container" onSubmit={save}>
        <h2 className="create-picnic-text">
          {isEditing ? "Edit Picnic" : "Create Picnic"}
        </h2>
        {saveError && <Banner type="error" message={saveError} />}

        <PicnicDetails
          // inputs
          title={title}
          date={date}
          time={time}
          location={location}

          // outputs to parent component Picnic
          onTitleChange={setTitle}
          onDateChange={setDate}
          onTimeChange={setTime}
          onLocationChange={setLocation}
        />

        <ThemeAndPalette
          selectedThemeId={theme}
          isEditing={isEditing}
          onThemeChange={setTheme}
        />

        <Activities
          selectedActivities={activities}
          onActivitiesChange={setActivities}
        />

        <div className="paired-sections">
          <FoodAndDrinks items={consumables} onItemsChange={setConsumables} />
          <PackingList items={packingItems} onItemsChange={setPackingItems} />
        </div>

        <GuestList items={guestNames} onItemsChange={setGuestNames} />

        <div className="button-container">
          <Link
            to={isEditing ? `/picnic/${uuid}` : "/"}
            className="round-button cancel-button"
          >
            Cancel
          </Link>
          <button
            type="submit" // this calls onSubmit of the form
            className="round-button save-button"
            // because the title is a useState hook, the input updates the state and
            // the update triggers the refresh
          >
            {isEditing ? "Save Changes" : "Save Picnic"}
          </button>
        </div>
      </form>
    </main>
  );
}

export default CreatePicnic;
