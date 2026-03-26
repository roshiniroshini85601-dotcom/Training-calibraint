document.addEventListener("DOMContentLoaded", function () {
  let loggedInUser = localStorage.getItem("loggedInUser");
  if (!loggedInUser) {
    window.location.href = "index.html";
    return;
  }
  
 document.querySelectorAll(".logoutBtn").forEach(btn => {
  btn.addEventListener("click", function () {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
  });
});

document.querySelectorAll(".deleteAccountBtn").forEach(btn => {
  btn.addEventListener("click", function () {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    users = users.filter(user => user.email !== loggedInUser);

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.removeItem("loggedInUser");

    alert("Account deleted successfully!");
    window.location.href = "index.html";
  });
});
  const workoutHours = document.getElementById("workoutHours");
  const caloriesBurned = document.getElementById("caloriesBurned");
  const stepDisplay = document.getElementById("stepDisplay");

  function updateWorkoutSummary() {
    let stepsData = JSON.parse(localStorage.getItem("steps_" + loggedInUser)) || { today: 0 };
    let stepsToday = stepsData.today || 0;

    let hours = (stepsToday / 5000).toFixed(1);
    let calories = Math.floor(stepsToday * 0.04);

    workoutHours.innerText = hours + " hrs";
    caloriesBurned.innerText = calories + " kcal";
    stepDisplay.innerText = stepsToday + " steps";
  }
  const stepInput = document.getElementById("stepInput");
  const saveStepsBtn = document.getElementById("saveSteps");
  const stepsProgress = document.getElementById("stepsProgress");
  const stepsPercent = document.getElementById("stepsPercent");
  const stepGoalText = document.getElementById("stepGoalText");

  let stepData = JSON.parse(localStorage.getItem("steps_" + loggedInUser)) || {
    goal: 8500,
    today: 0
  };

  stepGoalText.innerText = stepData.goal;

  function updateStepsUI() {
    let percent = (stepData.today / stepData.goal) * 100;
    if (percent > 100) percent = 100;
    stepsProgress.style.width = percent + "%";
    stepsPercent.innerText = Math.floor(percent) + "% completed";
  }

  saveStepsBtn.addEventListener("click", function () {
    stepData.today = parseInt(stepInput.value) || 0;
    localStorage.setItem("steps_" + loggedInUser, JSON.stringify(stepData));
    updateStepsUI();
    updateWorkoutSummary();
  });

  const currentWeightInput = document.getElementById("currentWeightInput");
  const targetWeightInput = document.getElementById("targetWeightInput");
  const saveWeightBtn = document.getElementById("saveWeight");

  const currentWeightText = document.getElementById("currentWeightText");
  const targetWeightText = document.getElementById("targetWeightText");
  const weightProgress = document.getElementById("weightProgress");
  const weightPercent = document.getElementById("weightPercent");

  let weightData = JSON.parse(localStorage.getItem("weight_" + loggedInUser)) || {
    current: 0,
    target: 0
  }; 
  function updateWeightUI() {
    currentWeightText.innerText = weightData.current;
    targetWeightText.innerText = weightData.target;

    if (weightData.current && weightData.target) {
      let totalLoss = weightData.current - weightData.target;
      let progress = (totalLoss / weightData.current) * 100;

      if (progress < 0) progress = 0;
      if (progress > 100) progress = 100;

      weightProgress.style.width = progress + "%";
      weightPercent.innerText = Math.floor(progress) + "% progress";
    }
  }

  saveWeightBtn.addEventListener("click", function () {
    weightData.current = parseFloat(currentWeightInput.value) || 0;
    weightData.target = parseFloat(targetWeightInput.value) || 0;

    localStorage.setItem("weight_" + loggedInUser, JSON.stringify(weightData));
    updateWeightUI();
  });


  const habitsList = document.getElementById("habitsList");
  const addHabitBtn = document.getElementById("addHabitBtn");
  const searchHabitInput = document.getElementById("searchHabit");

  let habits = JSON.parse(localStorage.getItem("habits_" + loggedInUser)) || [];

  function renderHabits(filteredHabits = habits) {
    habitsList.innerHTML = "";

    filteredHabits.forEach(habit => {
      let percentage = (habit.completedSessions / habit.totalSessions) * 100;

      const habitDiv = document.createElement("div");
      habitDiv.classList.add("habit-item");

      habitDiv.innerHTML = `
        <div class="habit-title">${habit.title}</div>
        <small>Trainer: ${habit.trainer}</small>
        <p>${habit.completedSessions}/${habit.totalSessions} sessions</p>
        <p>${habit.streak || 0} Day Streak</p>

        <div class="progress-bar">
          <div class="progress-fill" style="width:${percentage}%"></div>
        </div>

        <button onclick="increaseSession(${habit.id})">Complete +</button>
        <button onclick="deleteHabit(${habit.id})"
          style="background:red;color:white;border:none;padding:5px 10px;border-radius:10px;margin-left:5px;">
          Delete
        </button>
      `;

      habitsList.appendChild(habitDiv);
    });
  }
  window.increaseSession = function (id) {

    habits = habits.map(habit => {

      if (habit.id === id && habit.completedSessions < habit.totalSessions) {

        const today = new Date().toDateString();

        if (habit.lastCompleted === today) return habit;

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);

        if (habit.lastCompleted === yesterday.toDateString()) {
          habit.streak += 1;
        } else {
          habit.streak = 1;
        }
        habit.lastCompleted = today;
        habit.completedSessions++;
      }

      return habit;
    });

    localStorage.setItem("habits_" + loggedInUser, JSON.stringify(habits));
    renderHabits();
  };

  window.deleteHabit = function (id) {
    habits = habits.filter(habit => habit.id !== id);
    localStorage.setItem("habits_" + loggedInUser, JSON.stringify(habits));
    renderHabits();
  };
const habitModal = document.getElementById("habitModal");
const saveHabitBtn = document.getElementById("saveHabit");
const closeModalBtn = document.getElementById("cancelHabit");

const habitTitleInput = document.getElementById("habitTitle");
const habitTrainerInput = document.getElementById("habitTrainer");
const habitSessionsInput = document.getElementById("habitSessions");

addHabitBtn.addEventListener("click", function () {
  habitModal.style.display = "flex";
});

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", function () {
    habitModal.style.display = "none";
  });
}

saveHabitBtn.addEventListener("click", function () {

  const title = habitTitleInput.value.trim();
  const trainer = habitTrainerInput.value.trim();
  const totalSessions = parseInt(habitSessionsInput.value);

  if (!title || !trainer || !totalSessions) {
    alert("Please fill all fields");
    return;
  }

  const newHabit = {
    id: Date.now(),
    title,
    trainer,
    totalSessions,
    completedSessions: 0,
    streak: 0,
    lastCompleted: null
  };

  habits.push(newHabit);
  localStorage.setItem("habits_" + loggedInUser, JSON.stringify(habits));
  renderHabits();

  habitTitleInput.value = "";
  habitTrainerInput.value = "";
  habitSessionsInput.value = "";

  habitModal.style.display = "none";
});
  searchHabitInput.addEventListener("input", (e) => {
    const searchText = e.target.value.toLowerCase();
    const filtered = habits.filter(habit => habit.title.toLowerCase().includes(searchText));
    renderHabits(filtered);
  });
  updateStepsUI();
  updateWeightUI();
  updateWorkoutSummary();
  renderHabits();
  renderCalendar(currentDate);
});
 const smenu = document.getElementById("smenu");
const emptyBox = document.querySelector(".empty-box");
const menuIcon = document.getElementById("logo");

menuIcon.addEventListener("click", function () {

  emptyBox.classList.toggle("active");

  if (emptyBox.classList.contains("active")) {
    menuIcon.classList.remove("fa-bars");
    menuIcon.classList.add("fa-times");
  } else {
    menuIcon.classList.remove("fa-times");
    menuIcon.classList.add("fa-bars");
  }

});