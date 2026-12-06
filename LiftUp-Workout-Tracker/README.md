# LiftUp — My Workout Tracker

LiftUp is a responsive workout tracking website. It helps users create workouts, record exercises, weights, sets and reps, and review their training history.

## Features

- Create, edit, and delete workouts
- Choose a workout type
- Add multiple exercises to each workout
- Record weight (lb), sets, and reps
- Add workout dates and optional notes
- Search workout names and exercises
- Filter workout history by type
- Dashboard summary cards
- Weekly workout consistency chart
- Exercise weight progress chart
- Responsive desktop and mobile layout
- Saves data in the browser using `localStorage`

## Technologies

- HTML5
- CSS3
- JavaScript (no framework)
- Browser localStorage

## Run locally

1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html` in a modern browser.

For the best development experience, open the folder in Visual Studio Code and use the Live Server extension, or run a local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

No package installation is required.

## Publish with GitHub Pages

1. Push the project files to your GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the branch you want to publish and the `/ (root)` folder.
5. Save and wait for GitHub Pages to publish the website.

## Data and privacy

Workout information is saved in the browser on the device being used. It is not sent to a server and will not automatically sync across browsers or devices. Clearing browser site data can remove saved workouts. Export/backup and account sync are not included in this version.

## Project structure

```text
LiftUp-Workout-Tracker/
├── index.html
├── README.md
├── code/
│   ├── app.js
│   └── styles.css
├── tests/
│   └── TESTING.md
└── documents/
    ├── ARCHITECTURE.md
    └── USER-MANUAL.md
```

## Project requirements

| # | Requirement | Implementation |
|---|---|---|
| 1 | Create a workout | Workout form |
| 2 | Choose workout type | Workout type dropdown and quick-start cards |
| 3 | Add exercises | Add exercise rows |
| 4 | Enter weight, sets, and reps | Exercise fields |
| 5 | Save a workout | Save button and browser storage |
| 6 | View previous workouts | Workout history |
| 7 | Edit a saved workout | Edit action |
| 8 | Delete a workout | Delete action with confirmation |
| 9 | Keep information organized | Dashboard, history, search, filters |
| 10 | Publish as a website | GitHub Pages instructions above |

## Author

Maryan Abdi  
Northern Kentucky University
