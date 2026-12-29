/**
 * NOTE: Since we're only using local storage and we have no backend API,
 * we'll just call this picnicStorage
 **/

const STORAGE_KEY = "planned-picnics";

export class PicnicStorageError extends Error {
  constructor(message) {
    super(message);
    this.name = "PicnicStorageError";
  }
}

export function getPicnics() {
  let serializedPicnics;

  try {
    serializedPicnics = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    throw new PicnicStorageError(
      "Could not access saved picnics in this browser.",
    );
  }

  if (serializedPicnics === null) {
    return [];
  }

  let picnics;

  try {
    picnics = JSON.parse(serializedPicnics);
  } catch {
    throw new PicnicStorageError("Saved picnic data could not be read.");
  }

  if (!Array.isArray(picnics)) {
    throw new PicnicStorageError("Saved picnic data has an invalid format.");
  }

  return picnics;
}

export function savePicnic(picnic) {
  const savedPicnic = {
    id: crypto.randomUUID(),
    ...picnic,
  };
  const picnics = [...getPicnics(), savedPicnic];

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(picnics));
  } catch {
    throw new PicnicStorageError("Could not save the picnic in this browser.");
  }

  return savedPicnic;
}

export function updatePicnic(id, picnic) {
  const picnics = getPicnics();
  const picnicIndex = picnics.findIndex((savedPicnic) => savedPicnic.id === id);

  if (picnicIndex === -1) {
    throw new PicnicStorageError("Picnic cannot be found.");
  }

  const updatedPicnic = { ...picnics[picnicIndex], ...picnic, id };
  picnics[picnicIndex] = updatedPicnic;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(picnics));
  } catch {
    throw new PicnicStorageError("Could not save the picnic in this browser.");
  }

  return updatedPicnic;
}

export function deletePicnic(id) {
  const picnics = getPicnics();
  const remainingPicnics = picnics.filter((picnic) => picnic.id !== id);

  if (remainingPicnics.length === picnics.length) {
    throw new PicnicStorageError("Picnic cannot be found.");
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(remainingPicnics));
  } catch {
    throw new PicnicStorageError(
      "Could not delete the picnic in this browser.",
    );
  }
}
