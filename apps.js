// Register
document.getElementById("registerForm")?.addEventListener("submit", function(e){
    e.preventDefault();
    alert("Registered Successfully!");
    window.location.href = "login.html";
});

// Login → Redirect to dashboard
document.getElementById("loginForm")?.addEventListener("submit", function(e){
    e.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email && password){
        alert("Login Successful!");
        window.location.href = "dashboard.html"; // MAIN PAGE
    } else {
        alert("Invalid Login");
    }
});

// Recommendations
if(document.getElementById("recommendations")){
    document.getElementById("recommendations").innerHTML = `
        <p>🔥 B.Tech - Artificial Intelligence</p>
        <p>📊 B.Sc - Data Science</p>
        <p>💼 B.Com - Finance</p>
    `;
}