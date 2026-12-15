/* Javascript Plan

This file will contain the javascript for the mtm6302 final project. The project is a fitness tracker that 
will allow users to track their workouts, weight, and steps. The project will also allow users to view statistics 
about their fitness progress.

*/

/* 
=========================================
1. Variables and data 
=========================================

Create an empty array called workouts.
This will store workout objects.

Create an empty array called weightEntries.
This will store weight entry objects.

Create an empty array called dailySteps.
This will store daily step objects.

Create an empty object called userProfile.
This will store the user's basic profile information.

Each workout object will contain:
- id
- exercise
- date
- weight
- sets
- reps

Each weight object will contain:
- id
- date
- weight
- unit

Each step object will contain:
- date
- steps

*/

let workouts = [];
let weightEntries = [];
let dailySteps = [];

let userProfile = {
    name: "",
    email: ""
};

/* 
=========================================
2. DOM Selectors
=========================================

Create an empty array called workouts.
This will store workout objects.

Create an empty array called weightEntries.
This will store weight entry objects.

Create an empty array called dailySteps.
This will store daily step objects.

Create an empty object called userProfile.
This will store the user's basic profile information.

Each workout object will contain:
- id
- exercise
- date
- weight
- sets
- reps

Each weight object will contain:
- id
- date
- weight
- unit

Each step object will contain:
- date
- steps

*/

const profileForm = document.querySelector("#profile-form");
const workoutForm = document.querySelector("#workout-form");
const weightForm = document.querySelector("#weight-form");

const workoutHistory = document.querySelector("#workout-history");
const weightHistory = document.querySelector("#weight-history");

const profileMessage = document.querySelector("#profile-message");
const workoutMessage = document.querySelector("#workout-message");
const weightMessage = document.querySelector("#weight-message");

/*
=========================================
3. Local Storage Keys
=========================================

Use these project-specific Local Storage keys:

mtm6302-fitpulse-profile
mtm6302-fitpulse-workouts
mtm6302-fitpulse-weight-entries
mtm6302-fitpulse-daily-steps

*/

const STORAGE_KEYS = {
    profile: "mtm6302-fitpulse-profile",
    workouts: "mtm6302-fitpulse-workouts",
    weights: "mtm6302-fitpulse-weight-entries",
    steps: "mtm6302-fitpulse-daily-steps"
};

/*
=========================================
4. Startup and loading data
=========================================

When the application opens:

1. Prepare the arrays and profile object.
2. Check Local Storage for saved information.
3. If saved information exists, parse the JSON data.
4. Load the information into the correct arrays and object.
5. Display the saved profile information.
6. Display the workout history.
7. Display the weight history.
8. Display available step information.
9. Update dashboard summaries.

If no saved information exists:
- Keep the arrays empty.
- Display the empty-state messages.
- Allow the user to begin adding information.

If saved information cannot be read:
- Display a useful error message.
- Avoid displaying invented information.
*/

// Find a form field using possible IDs or names.
function getField(form, selectors) {
    if (!form) {
        return null;
    }

    return form.querySelector(selectors);
}

// Get the value from a form field.
function getFieldValue(form, selectors) {
    const field = getField(form, selectors);

    return field ? field.value.trim() : "";
}

// Display a message to the user.
function showMessage(element, message, isError = false) {
    if (!element) {
        return;
    }

    element.textContent = message;
    element.style.color = isError ? "#FF6B6B" : "#FF934A";
}

// Create a unique ID for new entries.
function createID() {
    return Date.now() + Math.floor(Math.random() * 1000);
}

// Format dates for display.
function formatDate(date) {
    if (!date) {
        return "No date";
    }

    const parts = date.split("-");

    if (parts.length !== 3) {
        return date;
    }

    return `${parts[1]}/${parts[2]}/${parts[0]}`;
}

/*
=========================================
5. Local Storage & Saving data
=========================================

Create a saveData() function.

The function will:
1. Convert the profile object into JSON.
2. Convert the workout array into JSON.
3. Convert the weight array into JSON.
4. Convert the daily steps array into JSON.
5. Save each value using its matching Local Storage key.

Call saveData() after successfully adding,
editing, or deleting information.
*/

function loadData() {
    try {
        const savedProfile = localStorage.getItem(STORAGE_KEYS.profile);
        const savedWorkouts = localStorage.getItem(STORAGE_KEYS.workouts);
        const savedWeights = localStorage.getItem(STORAGE_KEYS.weights);
        const savedSteps = localStorage.getItem(STORAGE_KEYS.steps);

        userProfile = savedProfile ? JSON.parse(savedProfile) : {
            name: "",
            email: ""
        };

        workouts = savedWorkouts ? JSON.parse(savedWorkouts) : [];
        weightEntries = savedWeights ? JSON.parse(savedWeights) : [];
        dailySteps = savedSteps ? JSON.parse(savedSteps) : [];

        // Make sure saved information has the expected format.
        if (!Array.isArray(workouts)) {
            workouts = [];
        }

        if (!Array.isArray(weightEntries)) {
            weightEntries = [];
        }

        if (!Array.isArray(dailySteps)) {
            dailySteps = [];
        }

        if (!userProfile || typeof userProfile !== "object") {
            userProfile = { name: "", email: "" };
        }

    } catch (error) {
        console.error("Could not load Fitpulse data:", error);

        workouts = [];
        weightEntries = [];
        dailySteps = [];
        userProfile = { name: "", email: "" };

        alert("Some saved information could not be read. Your app has started with empty information.");
    }
}

function saveData() {
    try {
        localStorage.setItem(
            STORAGE_KEYS.profile,
            JSON.stringify(userProfile)
        );

        localStorage.setItem(
            STORAGE_KEYS.workouts,
            JSON.stringify(workouts)
        );

        localStorage.setItem(
            STORAGE_KEYS.weights,
            JSON.stringify(weightEntries)
        );

        localStorage.setItem(
            STORAGE_KEYS.steps,
            JSON.stringify(dailySteps)
        );

    } catch (error) {
        console.error("Could not save Fitpulse data:", error);
        alert("Your information could not be saved. Check your browser storage settings.");
    }
}

/*
=========================================
6. Profile Setup
=========================================

Listen for the profile form submit event.

Create a saveProfile() function.

The function will:
1. Prevent the form from refreshing the page.
2. Read the user's name and email.
3. Remove unnecessary spaces from the values.
4. Check that the name and email are valid.
5. Display an error if required information is missing.
6. Save the information in the userProfile object.
7. Save the profile using Local Storage.
8. Display a success message.
9. Update the profile information shown in Settings.

*/

function saveProfile(event) {
    event.preventDefault();

    const name = getFieldValue(
        profileForm,
        "#profile-name, [name='name']"
    );

    const email = getFieldValue(
        profileForm,
        "#profile-email, [name='email']"
    );

    if (!name || !email) {
        showMessage(
            profileMessage,
            "Please enter your name and email.",
            true
        );
        return;
    }

    // Basic email validation.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showMessage(
            profileMessage,
            "Please enter a valid email address.",
            true
        );
        return;
    }

    userProfile = {
        name: name,
        email: email
    };

    saveData();
    showProfile();

    showMessage(
        profileMessage,
        "Your profile has been saved successfully!"
    );
}

// Display saved profile information.
function showProfile() {
    const nameField = document.querySelector("#profile-name");
    const emailField = document.querySelector("#profile-email");

    if (nameField && userProfile.name) {
        nameField.value = userProfile.name;
    }

    if (emailField && userProfile.email) {
        emailField.value = userProfile.email;
    }

    const welcomeName = document.querySelector("#welcome-name");
    const settingsName = document.querySelector("#settings-profile-name");
    const settingsEmail = document.querySelector("#settings-profile-email");

    if (welcomeName) {
        welcomeName.textContent = userProfile.name || "Welcome!";
    }

    if (settingsName) {
        settingsName.textContent = userProfile.name || "No profile saved";
    }

    if (settingsEmail) {
        settingsEmail.textContent = userProfile.email || "No email saved";
    }
}

/*
=========================================
7. F1 - Workout Tracking
=========================================

Listen for the workout form submit event.

Create an addWorkout() function.

The function will:
1. Prevent the page from refreshing.
2. Read the selected exercise.
3. Read the custom exercise field.
4. Read the workout date.
5. Read the weight lifted.
6. Read the number of sets.
7. Read the number of reps.
8. Check whether the required information is present.
9. If Custom is selected, use the custom exercise name.
10. Check that weight, sets and reps are valid numbers.
11. Create a new workout object with a unique ID.
12. Add the object to the workouts array.
13. Call showWorkouts().
14. Call saveData().
15. Clear the form.
16. Display a success message.

If information is missing or invalid:
- Do not add the workout.
- Display an error message.
- Keep the saved information unchanged.

Create a showWorkouts() function.

The function will:
1. Clear the current workout history display.
2. Check whether the workouts array is empty.
3. If empty, show the empty-state message.
4. If entries exist, create a display item for each workout.
5. Display exercise, date, weight, sets and reps.
6. Add an Edit button to each entry.
7. Add a Delete button to each entry.

Create an editWorkout() function.

The function will:
1. Identify the workout using its ID.
2. Find the selected workout in the array.
3. Allow the user to change its information.
4. Validate the updated information.
5. Update the existing object.
6. Refresh the workout history.
7. Save the updated array.

Create a deleteWorkout() function.

The function will:
1. Identify the selected workout using its ID.
2. Remove that workout from the array.
3. Refresh the workout history.
4. Save the updated array.

Multiple entries for the same exercise on the same
date must be allowed.
*/


function addWorkout(event) {
    event.preventDefault();

    // Get information from the workout form.
    const exerciseSelect = document.querySelector("#exercise");
    const customExercise = document.querySelector("#custom-exercise");
    const dateInput = document.querySelector("#workout-date");
    const weightInput = document.querySelector("#workout-weight");
    const setsInput = document.querySelector("#workout-sets");
    const repsInput = document.querySelector("#workout-reps");

    // Check which exercise was selected.
    let exercise = exerciseSelect.value;

    if (exercise === "Custom") {
        exercise = customExercise.value.trim();
    }

    // Get the remaining form values.
    const date = dateInput.value;
    const weight = Number(weightInput.value);
    const sets = Number(setsInput.value);
    const reps = Number(repsInput.value);

    // Check that required information is entered.
    if (!exercise || !date || weightInput.value === "" ||
        setsInput.value === "" || repsInput.value === "") {

        showMessage(
            workoutMessage,
            "Please complete all workout fields.",
            true
        );

        return;
    }

    // Check that the numbers are valid.
    if (
        !Number.isFinite(weight) ||
        weight < 0 ||
        !Number.isInteger(sets) ||
        sets <= 0 ||
        !Number.isInteger(reps) ||
        reps <= 0
    ) {
        showMessage(
            workoutMessage,
            "Please enter a valid weight, sets, and reps.",
            true
        );

        return;
    }

    // Create a new workout object.
    const newWorkout = {
        id: createID(),
        exercise: exercise,
        date: date,
        weight: weight,
        sets: sets,
        reps: reps
    };

    // Add the workout to the array.
    workouts.push(newWorkout);

    // Save and update the application.
    saveData();
    showWorkouts();
    updateDashboard();
    updateStatistics();

    // Clear the form.
    workoutForm.reset();

    showMessage(
        workoutMessage,
        "Workout added successfully!"
    );
}


// Display workout history.
function showWorkouts() {
    if (!workoutHistory) {
        return;
    }

    workoutHistory.replaceChildren();

    if (workouts.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "empty-state";
        emptyMessage.textContent = "No workouts added yet. Start tracking your workouts!";
        workoutHistory.appendChild(emptyMessage);
        return;
    }

    // Display newest workouts first.
    const sortedWorkouts = [...workouts].sort((a, b) => {
        return b.date.localeCompare(a.date);
    });

    sortedWorkouts.forEach(workout => {
        const card = document.createElement("div");
        card.className = "content-card";

        const heading = document.createElement("h3");
        heading.textContent = workout.exercise;

        const details = document.createElement("p");
        details.textContent =
            `${formatDate(workout.date)} | ${workout.weight} lbs | ${workout.sets} sets | ${workout.reps} reps`;

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "button";
        editButton.textContent = "Edit";
        editButton.dataset.action = "edit";
        editButton.dataset.id = workout.id;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "button";
        deleteButton.textContent = "Delete";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = workout.id;
        deleteButton.style.marginLeft = "10px";

        card.append(heading, details, editButton, deleteButton);
        workoutHistory.appendChild(card);
    });
}


// Edit an existing workout.
function editWorkout(id) {
    const workout = workouts.find(item => item.id === id);

    if (!workout) {
        return;
    }

    const exercise = prompt("Exercise name:", workout.exercise);

    if (exercise === null) {
        return;
    }

    const date = prompt("Workout date (YYYY-MM-DD):", workout.date);

    if (date === null) {
        return;
    }

    const weight = prompt("Weight lifted in lbs:", workout.weight);

    if (weight === null) {
        return;
    }

    const sets = prompt("Number of sets:", workout.sets);

    if (sets === null) {
        return;
    }

    const reps = prompt("Number of reps:", workout.reps);

    if (reps === null) {
        return;
    }

    const updatedWeight = Number(weight);
    const updatedSets = Number(sets);
    const updatedReps = Number(reps);

    if (
        !exercise.trim() ||
        !date.trim() ||
        !Number.isFinite(updatedWeight) ||
        updatedWeight < 0 ||
        !Number.isInteger(updatedSets) ||
        updatedSets <= 0 ||
        !Number.isInteger(updatedReps) ||
        updatedReps <= 0
    ) {
        alert("Invalid information. Your workout was not changed.");
        return;
    }

    workout.exercise = exercise.trim();
    workout.date = date.trim();
    workout.weight = updatedWeight;
    workout.sets = updatedSets;
    workout.reps = updatedReps;

    saveData();
    showWorkouts();
    updateDashboard();
    updateStatistics();
}

// Delete a workout.
function deleteWorkout(id) {
    const confirmed = confirm("Are you sure you want to delete this workout?");

    if (!confirmed) {
        return;
    }

    workouts = workouts.filter(workout => workout.id !== id);

    saveData();
    showWorkouts();
    updateDashboard();
    updateStatistics();
}

/*

=========================================
8. F2 - Weight Tracking
=========================================

Listen for the weight form submit event.

Create an addWeight() function.

The function will:
1. Prevent the page from refreshing.
2. Read the date.
3. Read the body weight.
4. Read the selected unit.
5. Check that the required fields are filled in.
6. Check that the weight is a valid positive number.
7. Create a new weight object with a unique ID.
8. Add the object to the weightEntries array.
9. Call showWeights().
10. Call saveData().
11. Clear the form.
12. Display a success message.

If the information is invalid:
- Do not add the entry.
- Display an error message.
- Keep existing entries unchanged.

Create a showWeights() function.

The function will:
1. Clear the current weight history display.
2. Check whether the weightEntries array is empty.
3. If empty, display an empty-state message.
4. If entries exist, display each date, weight and unit.
5. Add Edit and Delete buttons to each entry.

Create an editWeight() function.

The function will:
1. Find the selected entry using its ID.
2. Allow the user to update its date, weight and unit.
3. Validate the updated information.
4. Update the object in the array.
5. Refresh the history display.
6. Save the updated information.

Create a deleteWeight() function.

The function will:
1. Find the selected entry using its ID.
2. Remove it from the weightEntries array.
3. Refresh the history display.
4. Save the updated information.

*/


function addWeight(event) {
    event.preventDefault();

    const dateInput = document.querySelector("#weight-date");
    const weightInput = document.querySelector("#body-weight");
    const unitInput = document.querySelector("#weight-unit");

    const date = dateInput.value;
    const weight = Number(weightInput.value);
    const unit = unitInput.value;

    if (!date || weightInput.value === "" || weight <= 0) {
        showMessage(
            weightMessage,
            "Please enter a date and a valid body weight.",
            true
        );

        return;
    }

    const newEntry = {
        id: createID(),
        date: date,
        weight: weight,
        unit: unit
    };

    weightEntries.push(newEntry);

    saveData();
    showWeights();
    updateDashboard();
    updateStatistics();

    weightForm.reset();

    showMessage(
        weightMessage,
        "Weight entry added successfully!"
    );
}


// Display weight history.
function showWeights() {
    if (!weightHistory) {
        return;
    }

    weightHistory.replaceChildren();

    if (weightEntries.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "empty-state";
        emptyMessage.textContent = "No weight entries yet. Add your first entry to track your progress!";
        weightHistory.appendChild(emptyMessage);
        return;
    }

    const sortedEntries = [...weightEntries].sort((a, b) => {
        return b.date.localeCompare(a.date);
    });

    sortedEntries.forEach(entry => {
        const card = document.createElement("div");
        card.className = "content-card";

        const heading = document.createElement("h3");
        heading.textContent = `${entry.weight} ${entry.unit}`;

        const details = document.createElement("p");
        details.textContent = formatDate(entry.date);

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "button";
        editButton.textContent = "Edit";
        editButton.dataset.action = "edit";
        editButton.dataset.id = entry.id;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "button";
        deleteButton.textContent = "Delete";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = entry.id;
        deleteButton.style.marginLeft = "10px";

        card.append(heading, details, editButton, deleteButton);
        weightHistory.appendChild(card);
    });
}

// Edit an existing weight entry.
function editWeight(id) {
    const entry = weightEntries.find(item => item.id === id);

    if (!entry) {
        return;
    }

    const date = prompt("Date (YYYY-MM-DD):", entry.date);

    if (date === null) {
        return;
    }

    const weight = prompt("Body weight:", entry.weight);

    if (weight === null) {
        return;
    }

    const unit = prompt("Unit (lbs or kg):", entry.unit);

    if (unit === null) {
        return;
    }

    const updatedWeight = Number(weight);
    const updatedUnit = unit.trim().toLowerCase();

    if (
        !date.trim() ||
        !Number.isFinite(updatedWeight) ||
        updatedWeight <= 0 ||
        (updatedUnit !== "lbs" && updatedUnit !== "kg")
    ) {
        alert("Invalid information. Your weight entry was not changed.");
        return;
    }

    entry.date = date.trim();
    entry.weight = updatedWeight;
    entry.unit = updatedUnit;

    saveData();
    showWeights();
    updateDashboard();
    updateStatistics();
}

// Delete a weight entry.
function deleteWeight(id) {
    const confirmed = confirm("Are you sure you want to delete this weight entry?");

    if (!confirmed) {
        return;
    }

    weightEntries = weightEntries.filter(entry => entry.id !== id);

    saveData();
    showWeights();
    updateDashboard();
    updateStatistics();
}


/*
=========================================
9. F3 - Step Tracking
=========================================

Create a showSteps() function.

The function will:
1. Check whether a supported phone step-tracking
   source is available.
2. If available, request permission if required.
3. Display a loading message while step information
   is being requested.
4. Receive the available daily step count.
5. Display the daily step count.
6. Save available step information if appropriate.
7. Update the dashboard step summary.

If step tracking is unavailable:
- Do not create a fake step count.
- Display the unavailable message.
- Explain that a supported step source is required.

If the request fails:
- Display an error message.
- Do not replace the saved information with fake data.

The phone step source must be investigated and
confirmed before this feature is implemented.

*/

function showSteps() {
    const stepCount = document.querySelector("#step-count");
    const stepStatus = document.querySelector("#step-status");

    if (stepCount) {
        stepCount.textContent = "--";
    }

    if (stepStatus) {
        stepStatus.textContent =
            "Step tracking is currently unavailable. A supported phone step-tracking source is required.";
    }

}


/*
=========================================
10. Dashboard and Statistics
=========================================

Create an updateDashboard() function.

The function will:
1. Count the saved workout entries.
2. Find the latest weight entry.
3. Display available daily step information.
4. Update the dashboard summary cards.
5. Calculate totals from the arrays instead of
   storing duplicate totals.

Create an updateStatistics() function.

The function will:
1. Display the total number of workouts.
2. Calculate the average weight where appropriate.
3. Display available progress information.
4. Update the progress areas.

*/

function updateDashboard() {
    const workoutCount = document.querySelector(
        "#workout-count, #dashboard-workouts, #total-workouts"
    );

    const latestWeightDisplay = document.querySelector(
        "#latest-weight, #dashboard-weight"
    );

    const stepDisplay = document.querySelector(
        "#step-count, #dashboard-steps"
    );

    if (workoutCount) {
        workoutCount.textContent = workouts.length;
    }

    if (latestWeightDisplay) {
        if (weightEntries.length > 0) {
            const latestEntry = [...weightEntries].sort((a, b) => {
                return b.date.localeCompare(a.date);
            })[0];

            latestWeightDisplay.textContent =
                `${latestEntry.weight} ${latestEntry.unit}`;
        } else {
            latestWeightDisplay.textContent = "--";
        }
    }

    if (stepDisplay) {
        stepDisplay.textContent = "--";
    }
}

function updateStatistics() {
    const totalWorkouts = document.querySelector(
        "#total-workouts, #statistics-workouts"
    );

    const averageWeight = document.querySelector(
        "#average-weight, #statistics-weight"
    );

    if (totalWorkouts) {
        totalWorkouts.textContent = workouts.length;
    }

    if (averageWeight) {
        if (weightEntries.length === 0) {
            averageWeight.textContent = "--";
        } else {
            // Only average entries using the same unit.
            const lbsEntries = weightEntries.filter(entry => entry.unit === "lbs");
            const kgEntries = weightEntries.filter(entry => entry.unit === "kg");

            let averageText = [];

            if (lbsEntries.length > 0) {
                const total = lbsEntries.reduce((sum, entry) => {
                    return sum + entry.weight;
                }, 0);

                averageText.push(
                    `${(total / lbsEntries.length).toFixed(1)} lbs`
                );
            }

            if (kgEntries.length > 0) {
                const total = kgEntries.reduce((sum, entry) => {
                    return sum + entry.weight;
                }, 0);

                averageText.push(
                    `${(total / kgEntries.length).toFixed(1)} kg`
                );
            }

            averageWeight.textContent = averageText.join(" / ");
        }
    }
}

/*
=========================================
11. Navigation
=========================================

The navigation links will take the user to the
matching sections of the page.

Check that each navigation link points to the
correct section ID.

The navigation should remain usable on mobile
and desktop screens.

=========================================
12. Clear Data
=========================================

Create a clearData() function.

The function will:
1. Ask the user to confirm before deleting data.
2. Remove the Fitpulse Local Storage keys.
3. Reset the workouts array.
4. Reset the weightEntries array.
5. Reset the dailySteps array.
6. Reset the userProfile object.
7. Refresh the page displays.
8. Show the empty-state messages.

Do not clear saved information without confirmation.

*/

function clearData() {
    const confirmed = confirm(
        "Are you sure you want to clear all Fitpulse information? This cannot be undone."
    );

    if (!confirmed) {
        return;
    }

    // Remove only Fitpulse storage keys.
    localStorage.removeItem(STORAGE_KEYS.profile);
    localStorage.removeItem(STORAGE_KEYS.workouts);
    localStorage.removeItem(STORAGE_KEYS.weights);
    localStorage.removeItem(STORAGE_KEYS.steps);

    // Reset application information.
    workouts = [];
    weightEntries = [];
    dailySteps = [];

    userProfile = {
        name: "",
        email: ""
    };

    // Refresh the page displays.
    if (profileForm) {
        profileForm.reset();
    }

    if (workoutForm) {
        workoutForm.reset();
    }

    if (weightForm) {
        weightForm.reset();
    }

    showProfile();
    showWorkouts();
    showWeights();
    showSteps();
    updateDashboard();
    updateStatistics();

    showMessage(profileMessage, "All Fitpulse information has been cleared.");
}


/*
=========================================
13. Event Listeners
=========================================

Add a submit event listener to the profile form.
Call saveProfile() when submitted.

Add a submit event listener to the workout form.
Call addWorkout() when submitted.

Add a submit event listener to the weight form.
Call addWeight() when submitted.

Add click event listeners for workout Edit buttons.
Call editWorkout() for the selected entry.

Add click event listeners for workout Delete buttons.
Call deleteWorkout() for the selected entry.

Add click event listeners for weight Edit buttons.
Call editWeight() for the selected entry.

Add click event listeners for weight Delete buttons.
Call deleteWeight() for the selected entry.

Add a click event listener for the clear-data button.
Call clearData() after confirmation.
*/

// Profile form.
if (profileForm) {
    profileForm.addEventListener("submit", saveProfile);
}

// Workout form.
if (workoutForm) {
    workoutForm.addEventListener("submit", addWorkout);
}

// Weight form.
if (weightForm) {
    weightForm.addEventListener("submit", addWeight);
}

// Workout Edit and Delete buttons.
// Event delegation allows buttons to work
// even after the history is refreshed.
if (workoutHistory) {
    workoutHistory.addEventListener("click", function(event) {
        const button = event.target.closest("button[data-action]");

        if (!button) {
            return;
        }

        const id = Number(button.dataset.id);
        const action = button.dataset.action;

        if (action === "edit") {
            editWorkout(id);
        }

        if (action === "delete") {
            deleteWorkout(id);
        }
    });
}

// Weight Edit and Delete buttons.
if (weightHistory) {
    weightHistory.addEventListener("click", function(event) {
        const button = event.target.closest("button[data-action]");

        if (!button) {
            return;
        }

        const id = Number(button.dataset.id);
        const action = button.dataset.action;

        if (action === "edit") {
            editWeight(id);
        }

        if (action === "delete") {
            deleteWeight(id);
        }
    });
}

/*
=========================================
14. Final Startup Order
=========================================

When the application starts:

1. Prepare variables and arrays.
2. Select the required HTML elements.
3. Load saved information from Local Storage.
4. Display the saved profile.
5. Display workouts.
6. Display weight entries.
7. Display available step information.
8. Update dashboard and statistics.
9. Prepare event listeners.
*/

function startApp() {
    // Load saved information.
    loadData();

    // Display saved information.
    showProfile();
    showWorkouts();
    showWeights();
    showSteps();

    // Update dashboard and statistics.
    updateDashboard();
    updateStatistics();

    // Prepare the Clear Data button.
    setupClearButton();

    console.log("Fitpulse application started successfully!");
}

// Start the application.
startApp();