# LiftUp Testing Plan

This project is a browser-based application with no configured automated test runner. The following manual test cases can be completed in a browser.

| ID | Test | Steps | Expected result |
|---|---|---|---|
| T01 | Open application | Open `index.html` | Dashboard loads without an error |
| T02 | Create workout | Enter a name, type, date, one exercise, weight, sets, reps; save | Workout appears in Recent workouts and history |
| T03 | Required fields | Try saving with a blank workout name | Form prevents saving and displays validation |
| T04 | Multiple exercises | Add a second exercise and save | Both exercises appear in the workout |
| T05 | Edit workout | Select Edit, change details, save | Updated details appear; no duplicate workout is created |
| T06 | Delete workout | Select Delete and confirm | Workout is removed |
| T07 | Cancel deletion | Select Delete and cancel | Workout remains |
| T08 | Search | Search for an exercise name | Matching workout appears |
| T09 | Filter | Choose a workout type | Only that type appears |
| T10 | Dashboard stats | Add multiple workouts | Summary values update |
| T11 | Weekly chart | Add a workout dated within the last 7 days | Corresponding day count increases |
| T12 | Exercise progress | Log the same exercise on different dates and choose it | Weight history chart appears |
| T13 | Persistence | Refresh the browser after saving | Previously saved workouts remain |
| T14 | Mobile layout | Resize browser to a narrow screen | Navigation, cards, forms, and modal remain usable |

## Test types

- **Unit testing:** Future automated tests can target validation, volume calculation, and date grouping as separate functions.
- **Integration testing:** Verify that form submission, browser storage, and page rendering work together.
- **Regression testing:** Repeat the test cases after changes to make sure existing features still work.
- **Acceptance testing:** Ask a user to create, find, edit, and delete a workout and confirm the application meets the project requirements.

## Test results

Record the date, browser, test ID, actual result, and pass/fail status when executing the tests. Do not mark tests as passed until they have been run.
