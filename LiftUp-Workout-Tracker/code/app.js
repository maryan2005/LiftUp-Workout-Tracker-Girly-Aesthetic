var workouts = [];

function loadWorkouts() {
    var savedWorkouts = localStorage.getItem("liftup_workouts");
    if (savedWorkouts !== null) {
        workouts = JSON.parse(savedWorkouts);
    }
}

function saveWorkouts() {
    localStorage.setItem("liftup_workouts", JSON.stringify(workouts));
}

function makeId() {
    return new Date().getTime().toString();
}

function showMessage(message) {
    var toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(function () {
        toast.classList.remove("show");
    }, 2500);
}

function openWorkoutForm(type, workout) {
    document.getElementById("workout-form").reset();
    document.getElementById("exercise-rows").innerHTML = "";
    document.getElementById("form-error").textContent = "";

    if (workout) {
        document.getElementById("workout-id").value = workout.id;
        document.getElementById("modal-title").textContent = "Edit workout";
        document.getElementById("save-workout").textContent = "Save changes";
        document.getElementById("workout-name").value = workout.name;
        document.getElementById("workout-type").value = workout.type;
        document.getElementById("workout-date").value = workout.date;
        document.getElementById("workout-notes").value = workout.notes;

        for (var i = 0; i < workout.exercises.length; i++) {
            addExercise(workout.exercises[i]);
        }
    } else {
        document.getElementById("workout-id").value = "";
        document.getElementById("modal-title").textContent = "Log a workout";
        document.getElementById("save-workout").textContent = "Save workout";
        document.getElementById("workout-type").value = type || "Strength";
        document.getElementById("workout-date").value = new Date().toISOString().slice(0, 10);
        addExercise();
    }

    document.getElementById("workout-modal").classList.add("open");
    document.getElementById("workout-modal").setAttribute("aria-hidden", "false");
}

function closeWorkoutForm() {
    document.getElementById("workout-modal").classList.remove("open");
    document.getElementById("workout-modal").setAttribute("aria-hidden", "true");
}

function addExercise(exercise) {
    var row = document.createElement("div");
    row.className = "exercise-row";

    var name = "";
    var weight = "";
    var sets = "";
    var reps = "";

    if (exercise) {
        name = exercise.name;
        weight = exercise.weight;
        sets = exercise.sets;
        reps = exercise.reps;
    }

    row.innerHTML =
        '<label>Exercise name<input class="ex-name" type="text" maxlength="50" placeholder="e.g. Squat" value="' + safeText(name) + '" required></label>' +
        '<label>Weight (lb)<input class="ex-weight" type="number" min="0" placeholder="0" value="' + weight + '"></label>' +
        '<label>Sets<input class="ex-sets" type="number" min="1" placeholder="3" value="' + sets + '" required></label>' +
        '<label>Reps<input class="ex-reps" type="number" min="1" placeholder="10" value="' + reps + '" required></label>' +
        '<button type="button" class="remove-exercise" aria-label="Remove exercise">×</button>';

    row.querySelector(".remove-exercise").addEventListener("click", function () {
        if (document.getElementById("exercise-rows").children.length > 1) {
            row.remove();
        } else {
            showMessage("A workout needs at least one exercise.");
        }
    });

    document.getElementById("exercise-rows").appendChild(row);
}

function safeText(text) {
    return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function getExercises() {
    var rows = document.querySelectorAll(".exercise-row");
    var exercises = [];

    for (var i = 0; i < rows.length; i++) {
        var exercise = {
            name: rows[i].querySelector(".ex-name").value.trim(),
            weight: Number(rows[i].querySelector(".ex-weight").value) || 0,
            sets: Number(rows[i].querySelector(".ex-sets").value),
            reps: Number(rows[i].querySelector(".ex-reps").value)
        };

        exercises.push(exercise);
    }

    return exercises;
}

function saveWorkout(event) {
    event.preventDefault();

    var name = document.getElementById("workout-name").value.trim();
    var type = document.getElementById("workout-type").value;
    var date = document.getElementById("workout-date").value;
    var notes = document.getElementById("workout-notes").value.trim();
    var exercises = getExercises();
    var error = document.getElementById("form-error");

    if (name === "" || date === "") {
        error.textContent = "Please enter a workout name and date.";
        return;
    }

    for (var i = 0; i < exercises.length; i++) {
        if (exercises[i].name === "" || exercises[i].sets < 1 || exercises[i].reps < 1) {
            error.textContent = "Please enter an exercise name, sets, and reps.";
            return;
        }
    }

    var id = document.getElementById("workout-id").value;
    var workout = {
        id: id || makeId(),
        name: name,
        type: type,
        date: date,
        notes: notes,
        exercises: exercises
    };

    var found = false;

    for (var j = 0; j < workouts.length; j++) {
        if (workouts[j].id === id && id !== "") {
            workouts[j] = workout;
            found = true;
        }
    }

    if (!found) {
        workouts.push(workout);
    }

    saveWorkouts();
    closeWorkoutForm();
    displayEverything();

    if (found) {
        showMessage("Workout updated.");
    } else {
        showMessage("Workout saved.");
    }
}

function deleteWorkout(id) {
    var answer = confirm("Are you sure you want to delete this workout?");

    if (answer) {
        var newWorkouts = [];

        for (var i = 0; i < workouts.length; i++) {
            if (workouts[i].id !== id) {
                newWorkouts.push(workouts[i]);
            }
        }

        workouts = newWorkouts;
        saveWorkouts();
        displayEverything();
        showMessage("Workout deleted.");
    }
}

function formatDate(date) {
    var parts = date.split("-");
    var newDate = new Date(parts[0], parts[1] - 1, parts[2]);
    return newDate.toLocaleDateString();
}

function getVolume(workout) {
    var total = 0;

    for (var i = 0; i < workout.exercises.length; i++) {
        total += workout.exercises[i].weight * workout.exercises[i].sets * workout.exercises[i].reps;
    }

    return total;
}

function createWorkoutHTML(workout, buttons) {
    var exerciseCount = workout.exercises.length;
    var html = '<article class="workout-item">';
    html += '<div class="workout-symbol">🏋️</div>';
    html += '<div class="workout-main">';
    html += '<strong>' + safeText(workout.name) + '</strong>';
    html += '<small>' + safeText(workout.type) + ' · ' + formatDate(workout.date) + ' · ' + exerciseCount + ' exercises</small>';
    html += '</div>';
    html += '<div class="workout-meta">' + getVolume(workout).toLocaleString() + ' lb vol.</div>';

    if (buttons) {
        html += '<div class="workout-actions">';
        html += '<button class="mini-action" data-edit="' + workout.id + '">Edit</button>';
        html += '<button class="mini-action" data-delete="' + workout.id + '">Delete</button>';
        html += '</div>';
    }

    html += '</article>';
    return html;
}

function displayRecentWorkouts() {
    var list = document.getElementById("recent-list");
    var html = "";
    var count = 0;

    for (var i = workouts.length - 1; i >= 0; i--) {
        if (count < 5) {
            html += createWorkoutHTML(workouts[i], false);
            count++;
        }
    }

    if (html === "") {
        html = '<div class="empty-state"><div class="empty-icon">✦</div><strong>Your first workout starts here</strong><p>Log a workout to see your activity and progress.</p></div>';
    }

    list.innerHTML = html;
}

function displayWorkoutHistory() {
    var list = document.getElementById("history-list");
    var search = document.getElementById("search-workouts").value.toLowerCase();
    var type = document.getElementById("filter-type").value;
    var html = "";

    for (var i = workouts.length - 1; i >= 0; i--) {
        var workout = workouts[i];
        var matchesSearch = workout.name.toLowerCase().includes(search);

        for (var j = 0; j < workout.exercises.length; j++) {
            if (workout.exercises[j].name.toLowerCase().includes(search)) {
                matchesSearch = true;
            }
        }

        if (matchesSearch && (type === "" || workout.type === type)) {
            html += createWorkoutHTML(workout, true);
        }
    }

    if (html === "") {
        html = '<div class="empty-state"><div class="empty-icon">⌕</div><strong>No matching workouts</strong><p>Try another search or filter.</p></div>';
    }

    list.innerHTML = html;
}

function displayStats() {
    var totalExercises = 0;
    var totalVolume = 0;
    var activeDays = [];
    var weekCount = 0;
    var today = new Date();
    var weekAgo = new Date();
    weekAgo.setDate(today.getDate() - 6);

    for (var i = 0; i < workouts.length; i++) {
        totalExercises += workouts[i].exercises.length;
        totalVolume += getVolume(workouts[i]);

        if (activeDays.indexOf(workouts[i].date) === -1) {
            activeDays.push(workouts[i].date);
        }

        var workoutDate = new Date(workouts[i].date + "T12:00:00");
        if (workoutDate >= weekAgo) {
            weekCount++;
        }
    }

    document.getElementById("stat-total").textContent = workouts.length;
    document.getElementById("stat-week").textContent = weekCount;
    document.getElementById("stat-exercises").textContent = totalExercises;
    document.getElementById("stat-volume").textContent = totalVolume.toLocaleString();

    document.getElementById("progress-total").textContent = workouts.length;
    document.getElementById("progress-days").textContent = activeDays.length;
    document.getElementById("progress-exercises").textContent = totalExercises;
}

function displayWeeklyChart() {
    var chart = document.getElementById("weekly-chart");
    var days = [];
    var today = new Date();

    for (var i = 6; i >= 0; i--) {
        var day = new Date();
        day.setDate(today.getDate() - i);
        var date = day.getFullYear() + "-" + String(day.getMonth() + 1).padStart(2, "0") + "-" + String(day.getDate()).padStart(2, "0");
        var count = 0;

        for (var j = 0; j < workouts.length; j++) {
            if (workouts[j].date === date) {
                count++;
            }
        }

        days.push({ label: day.toLocaleDateString(undefined, { weekday: "short" }), count: count });
    }

    var highest = 1;
    for (var k = 0; k < days.length; k++) {
        if (days[k].count > highest) {
            highest = days[k].count;
        }
    }

    var html = "";
    for (var m = 0; m < days.length; m++) {
        var height = Math.max(2, (days[m].count / highest) * 100);
        html += '<div class="bar-column"><span class="bar-count">' + (days[m].count || "") + '</span>';
        html += '<div class="bar" style="height:' + height + '%"></div>';
        html += '<span class="bar-day">' + days[m].label + '</span></div>';
    }

    chart.innerHTML = html;
}

function displayExerciseOptions() {
    var select = document.getElementById("progress-exercise");
    var selected = select.value;
    var names = [];

    for (var i = 0; i < workouts.length; i++) {
        for (var j = 0; j < workouts[i].exercises.length; j++) {
            var name = workouts[i].exercises[j].name;
            if (names.indexOf(name) === -1) {
                names.push(name);
            }
        }
    }

    names.sort();
    var html = '<option value="">Choose an exercise</option>';

    for (var k = 0; k < names.length; k++) {
        html += '<option value="' + safeText(names[k]) + '">' + safeText(names[k]) + '</option>';
    }

    select.innerHTML = html;
    select.value = selected;
    displayExerciseProgress();
}

function displayExerciseProgress() {
    var name = document.getElementById("progress-exercise").value;
    var chart = document.getElementById("exercise-chart");

    if (name === "") {
        chart.innerHTML = '<div class="empty-state compact"><strong>Choose an exercise</strong><p>Progress will appear when you have logged it.</p></div>';
        return;
    }

    var entries = [];

    for (var i = 0; i < workouts.length; i++) {
        for (var j = 0; j < workouts[i].exercises.length; j++) {
            var exercise = workouts[i].exercises[j];
            if (exercise.name.toLowerCase() === name.toLowerCase()) {
                entries.push({ date: workouts[i].date, weight: exercise.weight });
            }
        }
    }

    entries.sort(function (a, b) {
        return a.date.localeCompare(b.date);
    });

    if (entries.length === 0) {
        chart.innerHTML = '<div class="empty-state compact"><strong>No data yet</strong><p>Log this exercise to see progress.</p></div>';
        return;
    }

    var highest = 1;
    for (var k = 0; k < entries.length; k++) {
        if (entries[k].weight > highest) {
            highest = entries[k].weight;
        }
    }

    var html = '<div class="workout-list">';
    for (var m = 0; m < entries.length; m++) {
        html += '<div class="workout-item"><div class="workout-main"><strong>' + formatDate(entries[m].date) + '</strong>';
        html += '<small>' + entries[m].weight + ' lb recorded</small></div></div>';
    }
    html += '</div>';
    chart.innerHTML = html;
}

function displayEverything() {
    displayStats();
    displayRecentWorkouts();
    displayWorkoutHistory();
    displayWeeklyChart();
    displayExerciseOptions();
}

function changePage(page) {
    var views = document.querySelectorAll(".view");
    var links = document.querySelectorAll(".nav-link");

    for (var i = 0; i < views.length; i++) {
        views[i].classList.remove("active");
    }

    for (var j = 0; j < links.length; j++) {
        links[j].classList.remove("active");
    }

    document.getElementById(page + "-view").classList.add("active");

    for (var k = 0; k < links.length; k++) {
        if (links[k].getAttribute("data-view") === page) {
            links[k].classList.add("active");
        }
    }

    var label = "Dashboard";
    if (page === "workouts") {
        label = "Workout history";
    } else if (page === "progress") {
        label = "Progress";
    }

    document.getElementById("page-label").textContent = label;
}

function startApp() {
    loadWorkouts();

    document.getElementById("open-workout").addEventListener("click", function () {
        openWorkoutForm("Strength");
    });

    document.getElementById("open-workout-top").addEventListener("click", function () {
        openWorkoutForm("Strength");
    });

    document.getElementById("history-add").addEventListener("click", function () {
        openWorkoutForm("Strength");
    });

    document.getElementById("add-exercise").addEventListener("click", function () {
        addExercise();
    });

    document.getElementById("close-modal").addEventListener("click", closeWorkoutForm);
    document.getElementById("cancel-modal").addEventListener("click", closeWorkoutForm);
    document.getElementById("workout-form").addEventListener("submit", saveWorkout);

    document.getElementById("search-workouts").addEventListener("input", displayWorkoutHistory);
    document.getElementById("filter-type").addEventListener("change", displayWorkoutHistory);
    document.getElementById("progress-exercise").addEventListener("change", displayExerciseProgress);

    var navLinks = document.querySelectorAll(".nav-link");
    for (var i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener("click", function () {
            changePage(this.getAttribute("data-view"));
        });
    }

    var quickButtons = document.querySelectorAll("[data-quick-type]");
    for (var j = 0; j < quickButtons.length; j++) {
        quickButtons[j].addEventListener("click", function () {
            openWorkoutForm(this.getAttribute("data-quick-type"));
        });
    }

    var viewButtons = document.querySelectorAll("[data-go]");
    for (var k = 0; k < viewButtons.length; k++) {
        viewButtons[k].addEventListener("click", function () {
            changePage(this.getAttribute("data-go"));
        });
    }

    document.addEventListener("click", function (event) {
        if (event.target.id === "workout-modal") {
            closeWorkoutForm();
        }

        if (event.target.hasAttribute("data-edit")) {
            var id = event.target.getAttribute("data-edit");

            for (var i = 0; i < workouts.length; i++) {
                if (workouts[i].id === id) {
                    openWorkoutForm(workouts[i].type, workouts[i]);
                }
            }
        }

        if (event.target.hasAttribute("data-delete")) {
            deleteWorkout(event.target.getAttribute("data-delete"));
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeWorkoutForm();
        }
    });

    document.getElementById("today-label").textContent =
        new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" }).toUpperCase();

    displayEverything();
}

startApp();
