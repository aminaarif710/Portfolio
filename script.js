// ===== Dark Mode Toggle =====
const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    darkModeBtn.textContent = "☀️";
  } else {
    darkModeBtn.textContent = "🌙";
  }
});

// ===== Fetch Random Quote =====
const fetchBtn = document.getElementById("fetchBtn");
const fetchResult = document.getElementById("fetchResult");

fetchBtn.addEventListener("click", () => {
  fetchResult.textContent = "Loading...";

  fetch("https://api.quotable.io/random")
    .then(res => res.json())
    .then(data => {
      fetchResult.textContent = `"${data.content}" — ${data.author}`;
    })
    .catch(error => {
      fetchResult.textContent = "Oops! Could not load quote. Please try again.";
      console.error("Fetch error:", error);
    });
});

// ===== Fetch Random Activity (Bonus B2 - different API) =====
const activityBtn = document.getElementById("activityBtn");
const activityResult = document.getElementById("activityResult");

activityBtn.addEventListener("click", () => {
  activityResult.textContent = "Loading...";

  fetch("https://bored-api.appbrewery.com/random")
    .then(res => res.json())
    .then(data => {
      activityResult.textContent = data.activity;
    })
    .catch(error => {
      activityResult.textContent = "Oops! Could not load activity. Please try again.";
      console.error("Fetch error:", error);
    });
});



  // Note: this demo only confirms the input locally.
  // A real send would need a backend or a service like Formspree.
  formStatus.textContent = `Thanks, ${nameInput.value}! Your message has been noted.`;
  nameInput.value = "";
  emailInput.value = "";
  messageInput.value = "";
