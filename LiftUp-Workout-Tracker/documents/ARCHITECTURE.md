# LiftUp Architecture and Design

## Overview

LiftUp is a client-side single-page web application built with HTML, CSS, and vanilla JavaScript. The app does not require a backend or package installation.

## Components

- `index.html`: Semantic page structure, navigation, dashboard, history, progress area, and workout modal.
- `code/styles.css`: Responsive layout, colors, typography, cards, forms, modal, and mobile styles.
- `code/app.js`: Application state, form validation, create/read/update/delete operations, browser persistence, filtering, and progress visualizations.

## Data model

A workout is stored as an object:

```javascript
{
  id: "unique-id",
  name: "Upper body day",
  type: "Strength",
  date: "2026-11-16",
  notes: "Optional notes",
  exercises: [
    { name: "Bench press", weight: 65, sets: 3, reps: 10 }
  ]
}
```

Each exercise contains a name, weight in pounds, number of sets, and number of reps.

## Data flow

1. The user enters workout details in the modal form.
2. JavaScript validates required fields and numeric ranges.
3. The workout is added to or updated in the in-memory workout array.
4. The array is serialized to browser `localStorage`.
5. The dashboard, history, and progress views are re-rendered from the saved data.

## Storage

The storage key is `liftup_workouts_v1`. Data is local to the browser profile and is not synchronized to a server.

## Design decisions

- Vanilla JavaScript keeps the project simple to run and publish.
- Local storage avoids requiring a backend for the prototype.
- Responsive CSS supports desktop and mobile screens.
- Workout records use a unique ID so edits and deletes target the correct record.
- Progress visualizations are generated from the saved workout records.

## Current limitations and future improvements

- No user accounts or cloud synchronization.
- No export/import backup feature yet.
- No server-side database.
- Exercise progress compares recorded weight; it does not infer form, health, or training quality.
- Future versions could add kilograms, workout templates, backup/export, authentication, a database, and more detailed charts.
