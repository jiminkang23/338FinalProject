
const workouts = JSON.parse(localStorage.getItem("workouts")) || [];

const sortedWorkouts = [...workouts].sort(function(a, b) {
    return a.date.localeCompare(b.date);
});


const today = new Date();
today.setHours(23, 59, 59, 999);

const weekStart = new Date();
weekStart.setDate(weekStart.getDate() - 6);
weekStart.setHours(0, 0, 0, 0);

const weeklyWorkouts = sortedWorkouts.filter(function(workout) {
    const date = new Date(workout.date + "T00:00:00");

    return date >= weekStart && date <= today;
});


const uniqueWorkouts = new Set();

weeklyWorkouts.forEach(function(workout) {
    uniqueWorkouts.add(workout.date + workout.name);
});

document.getElementById("workout-count").textContent =
    uniqueWorkouts.size;


let totalSets = 0;

weeklyWorkouts.forEach(function(workout) {
    totalSets += workout.sets;
});

document.getElementById("set-count").textContent = totalSets;


const bestWeights = {};
let personalRecords = 0;

sortedWorkouts.forEach(function(workout) {
    const exercise = workout.exercise.trim().toLowerCase();

    if (bestWeights[exercise] === undefined) {
        bestWeights[exercise] = workout.weight;
    } else if (workout.weight > bestWeights[exercise]) {
        bestWeights[exercise] = workout.weight;

        const date = new Date(workout.date + "T00:00:00");

        if (date >= weekStart && date <= today) {
            personalRecords++;
        }
    }
});

document.getElementById("pr-count").textContent =
    personalRecords;

const recentContainer = document.getElementById("recent-workouts");

if (workouts.length > 0) {
    recentContainer.innerHTML = "";

    const recentWorkouts = [...sortedWorkouts].reverse().slice(0, 5);

    recentWorkouts.forEach(function(workout) {
        const entry = document.createElement("article");
        entry.classList.add("workout-entry");

        const title = document.createElement("h3");
        title.textContent = workout.name;

        const exercise = document.createElement("p");
        exercise.textContent = workout.exercise + " | " + workout.date;

        const details = document.createElement("p");
        details.textContent =
            workout.weight + " lbs | " +
            workout.sets + " sets × " +
            workout.reps + " reps";

        entry.appendChild(title);
        entry.appendChild(exercise);
        entry.appendChild(details);

        recentContainer.appendChild(entry);
    });
}
