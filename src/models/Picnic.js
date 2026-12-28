/**
 * @typedef {Object} Picnic
 * @property {string} uuid
 * @property {string} title
 * @property {string} date
 * @property {string} time
 * @property {string} location
 * @property {string} theme
 * @property {string[]} activities
 * @property {string[]} consumables
 * @property {string[]} packingItems
 * @property {string[]} guestNames
 */

/**
 * @param {Omit<Picnic, "uuid">} values
 * @returns {Picnic}
 */
export function createPicnic(values) {
  return {
    uuid: crypto.randomUUID(),
    title: values.title.trim(),
    date: values.date,
    time: values.time,
    location: values.location.trim(),
    theme: values.theme,
    activities: [...values.activities],
    consumables: [...values.consumables],
    packingItems: [...values.packingItems],
    guestNames: [...values.guestNames],
  };
}
