
const workouts = JSON.parse(localStorage.getItem("workouts")) || [];

const exerciseSelect = document.getElementById("exercise-select");
const history = document.getElementById("workout-history");
const description = document.getElementById("chart-description");

let chart;

const exercises = [...new Set(workouts.map(function(workout) {
    return workout.exercise.trim().toLowerCase();
}))];

exercises.forEach(function(exercise) {
    const option = document.createElement("option");
    option.value = exercise;
    option.textContent = exercise;
    exerciseSelect.appendChild(option);
});

function updateChart() {
    const selectedExercise = exerciseSelect.value;

    const filtered = workouts.filter(function(workout) {
        return workout.exercise.trim().toLowerCase() === selectedExercise;
    });

    filtered.sort(function(a, b) {
        return a.date.localeCompare(b.date);
    });

    const dates = filtered.map(function(workout) {
        return workout.date;
    });

    const weights = filtered.map(function(workout) {
        return workout.weight;
    });

    if (chart) {
        chart.destroy();
    }

    description.textContent = filtered.map(function(workout) {
        return workout.date + ": " + workout.weight + " lbs";
    }).join("; ");

    chart = new Chart(document.getElementById("progress-chart"), {
        type: "line",
        data: {
            labels: dates,
            datasets: [{
                label: "Weight (lbs)",
                data: weights,
                borderColor: "#365b42",
                backgroundColor: "rgba(54, 91, 66, 0.15)",
                fill: true,
                tension: 0.3,
                pointRadius: 5
            }]
        },
        options: {
            responsive: true,
            animation: false,
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: "Weight (lbs)"
                    }
                }
            }
        }
    });
}

exerciseSelect.addEventListener("change", updateChart);

// Display workout history
if (workouts.length === 0) {
    history.textContent = "No workouts logged yet.";
    description.textContent = "Log a workout to see your progress.";
    exerciseSelect.disabled = true;
} else {
    [...workouts].sort(function(a, b) {
        return b.date.localeCompare(a.date);
    }).forEach(function(workout) {
        const entry = document.createElement("article");
        entry.classList.add("workout-entry");

        const title = document.createElement("h3");
        title.textContent = workout.name;

        const details = document.createElement("p");
        details.textContent =
            workout.exercise + " | " + workout.date;

        const stats = document.createElement("p");
        stats.textContent =
            workout.weight + " lbs | " +
            workout.sets + " sets × " +
            workout.reps + " reps";

        entry.appendChild(title);
        entry.appendChild(details);
        entry.appendChild(stats);

        history.appendChild(entry);
    });

    if (typeof Chart !== "undefined") {
        updateChart();
    } else {
        description.textContent = "Chart unavailable. See workout history below.";
        exerciseSelect.disabled = true;
    }
}
