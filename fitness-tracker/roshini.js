let registerForm = document.getElementById("registerform");

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirm-password").value;

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let existingUser = users.find(user => user.email === email);

    if (existingUser) {
      alert("User already exists");
      return;
    }
    users.push({
      email: email,
      password: password,
      workouts: []
    });
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("loggedInUser", email);
    alert("Registration successful!");
    window.location.href = "dashboard.html";
  });
}
