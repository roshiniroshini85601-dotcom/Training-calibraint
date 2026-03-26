let loginForm = document.getElementById("userForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let validUser = users.find(
      user => user.email === email && user.password === password
    );

    if (validUser) {
      localStorage.setItem("loggedInUser", email);
      // alert("Login successful!");
      window.location.href = "dashboard.html";
    } else {
      alert("Invalid email or password");
    }
  });
}
