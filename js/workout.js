
const today = new Date();

document.getElementById("date").value =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");
    
const form = document.getElementById("workout-form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const workout = {
        name: document.getElementById("workout-name").value,
        date: document.getElementById("date").value,
        muscle: document.getElementById("muscle").value,
        exercise: document.getElementById("exercise").value,
        weight: Number(document.getElementById("weight").value),
        sets: Number(document.getElementById("sets").value),
        reps: Number(document.getElementById("reps").value),
        notes: document.getElementById("notes").value
    };

    let workouts = JSON.parse(localStorage.getItem("workouts")) || [];

    workouts.push(workout);

    localStorage.setItem("workouts", JSON.stringify(workouts));

    window.location.href = "index.html";
});
