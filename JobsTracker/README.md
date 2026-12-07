# Jobs Tracker

A React app for tracking job applications: a kanban board, an interview calendar and an analytics dashboard. Data is kept in the browser (`localStorage`); there is no backend yet.

## Stack

- React 19 + Vite 8
- Tailwind CSS v4 (theme tokens and shared component classes in `src/index.css`)
- React Router (pages), Recharts (charts), react-toastify (toasts)
- Icons: `react-icons` (Feather) and `lucide-react`
- Linting: Oxlint

## Commands

| Command | What it does |
|---|---|
| `npm install` | Installs dependencies |
| `npm run dev` | Starts the dev server (http://localhost:5173) |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Serves the built `dist/` folder |
| `npm run lint` | Runs Oxlint |

## Pages

| Route | Component | Content |
|---|---|---|
| `/` | `src/Home.jsx` | Header with stats, Board (kanban) and Calendar tabs, command palette, keyboard shortcuts |
| `/dashboard` | `src/Dashboard.jsx` | Sidebar + tabs: Dashboard (overview), Analytics, Applications (table), Activity |

## Folder structure

```
src/
├── main.jsx                 Entry point
├── App.jsx                  Providers + routes
├── Home.jsx                 "/" page: tabs, shortcuts, command palette
├── Dashboard.jsx            "/dashboard" page
├── index.css                Tailwind theme tokens and component classes (.btn, .card, .modal, .input, ...)
├── components/
│   ├── Header.jsx           Top bar of the "/" page (stats, tabs, undo, shortcuts)
│   ├── CommandPalette.jsx   Ctrl/Cmd + K command list
│   ├── ThemeToggle.jsx      Light/dark switch
│   ├── ui/                  Reusable building blocks (Modal, Field)
│   ├── Board/               Kanban board: columns, cards, filters, form and detail modals
│   ├── Calendar/            Month view, interview form, interview popup, sidebar
│   └── Dashboard/           Dashboard tabs and layout
└── lib/
    ├── ApplicationsContext.js / ApplicationsProvider.jsx   Applications data (single source of truth)
    ├── ThemeContext.js / ThemeProvider.jsx                 Light/dark theme
    ├── applicationStatus.js  Status constants, getStats(), JobApplication typedef
    ├── storage.js            localStorage read/write
    └── applications.json     Default data used when localStorage is empty
```

## Data flow

```
applications.json ─┐
                   ├─> ApplicationsProvider ──> useApplications() ──> components
localStorage ──────┘          │
                              └── saves every change back to localStorage
```

- `ApplicationsProvider` (in `App.jsx`) holds the list of applications for every page.
- Any component reads or changes the data with the `useApplications()` hook:

```jsx
import { useApplications } from "../../lib/ApplicationsContext";

const { jobApplications, setJobApplications, canUndo, undoLastOperation } = useApplications();

// Update with a function so you always work on the latest list
setJobApplications(current => current.filter(application => application.id !== id));
```

- Every change made through `setJobApplications` is saved automatically and can be undone once (Ctrl/Cmd + Z).
- The shape of one application is documented by the `JobApplication` typedef in `src/lib/applicationStatus.js`.

## Statuses and stats

Use the constants instead of plain strings:

```js
import { APPLICATION_STATUS, getStats } from "../../lib/applicationStatus";

application.status === APPLICATION_STATUS.INTERVIEWING;

const { total, active, interviewing, offer, rejected, responseRate } = getStats(jobApplications);
```

## Shared UI components

- `Modal` (`src/components/ui/Modal.jsx`): overlay, header, close button, optional footer; closes on overlay click and Escape.
- `Field` (`src/components/ui/Field.jsx`): label + input + optional hint + error message.

```jsx
<Modal onClose={close} size="lg" title="Add application" description="...">
    <Field id="position" label="Job position" error={errors.position}>
        <input id="position" className="input" />
    </Field>
</Modal>
```

## Keyboard shortcuts (on "/")

| Key | Action |
|---|---|
| `N` | Add an application |
| `E` | Schedule an interview |
| `/` | Focus the search field |
| `1` / `2` | Open the Board / Calendar |
| `Ctrl/Cmd + Z` | Undo the last change |
| `Ctrl/Cmd + K` | Open the command palette |
| `?` | Show the shortcuts list |
| `Esc` | Close the open dialog |
