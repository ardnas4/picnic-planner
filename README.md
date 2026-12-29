# Picnic Planner

**Picnic Planner** (also branded as **Basket**) helps you organize the details
of a picnic in one place. Create a plan, customize its theme, keep track of
food, packing, activities, and guests, then return to edit or view it later.

**Try it:** <https://ardnas4.github.io/picnic-planner/>

## Features

### Plan a picnic

Each picnic can include:

- A required title. Whitespace-only titles are not accepted.
- An optional date, time, and location.
- A theme and its coordinated color palette.
- Selected activities.
- Custom food and drink items.
- A packing list.
- A guest list.

New picnics start with suggested food and packing items; these can be removed,
kept, or supplemented with your own. Date and time fields use the browser's
native pickers when available. Past dates are not allowed.

### Choose a look and activities

Pick from 12 preset themes: Classic Countryside, Boho Garden, Beach Day,
Afternoon Tea, Golden Hour, Family Fun, Coquette, Strawberry Shortcake,
Lavender Dreams, Matcha, Bookish, and Lemon. Each theme has its own description,
emoji, and five-color palette.

Activities are optional and can be selected or cleared individually:

- Frisbee
- Card games
- Kite flying
- Reading
- Live music
- Swimming
- Short hike
- Painting
- Bird watching
- Photo walk

### Review and manage plans

- The dashboard lists saved picnics with their theme, date, time, and location
  when those details have been provided.
- Open a picnic to see its complete summary, including its palette, activities,
  food and drinks, packing list, and guests.
- Edit a saved picnic without losing its existing details.
- Delete a picnic from the dashboard or summary page after confirming the
  deletion.
- Success and error feedback uses a shared banner component; success
  notifications can be dismissed.

### Accessibility

The interface uses labeled form controls, semantic buttons and links, and
accessible names for icon-only actions. Theme and activity choices expose their
selected state, and feedback banners announce errors and status updates to
assistive technology. The title and date rules are also reflected in the form
controls.

## Data and limitations

Picnics are stored in the browser's `localStorage`; there is no account or
backend service. Saved plans are available only in the same browser and site
origin where they were created. For example, data saved on the deployed site is
separate from data saved while running the app on `localhost`. Clearing that
browser's site data will remove its saved plans.

The app currently organizes picnic plans; it does not send invitations, check
the weather, sync plans between devices, or add events to a calendar.

## Run locally

Install a current Node.js version supported by Vite, then run:

```sh
npm ci
npm run dev
```

Vite prints a local URL in the terminal. Open that URL to use the app.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server. |
| `npm run lint` | Run Oxlint on the project. |
| `npm run build` | Create the production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run format` | Format project files with Prettier. |

## Routes

| Path | Page |
| --- | --- |
| `/` | Dashboard of planned picnics. |
| `/picnic/create` | Create a picnic. |
| `/picnic/:uuid` | View a picnic summary. |
| `/picnic/:uuid/edit` | Edit a saved picnic. |

Unknown paths redirect to the dashboard. The deployed build uses the
`/picnic-planner/` base path, which is configured for GitHub Pages.

## Project structure

```text
src/
  constants/       Preset themes and activities
  models/          Picnic data shape
  pages/           Dashboard, create/edit form, and picnic summary
  services/        Browser localStorage operations
  shared/          Reusable banners, item lists, and delete dialog
  utils/           Date and time formatting
  assets/          Icons and other static assets
.github/workflows/ GitHub Pages deployment workflow
```

## Deployment

The app is published at <https://ardnas4.github.io/picnic-planner/>. The
workflow in `.github/workflows/deploy.yml` runs on pushes to `main` and can
also be started manually from the repository's **Actions** tab. It installs
dependencies, runs lint and the production build, creates a fallback page for
client-side routes, and deploys the `dist/` output to GitHub Pages.

To enable Pages for a repository for the first time, open **Settings > Pages**
and select **GitHub Actions** as the build and deployment source.

## Technology

- React 19
- React Router
- Vite
- Sass
- Oxlint
