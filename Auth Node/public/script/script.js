const signUpButton = document.getElementById("signUp");
const logInButton = document.getElementById("logIn");
const container = document.getElementById("container");

const loginEmail = document.querySelector(".login-email");
const loginPass = document.querySelector(".login-pass");

const signPass = document.querySelector(".sign-pass");
const signEmail = document.querySelector(".sign-email");
const signName = document.querySelector(".sign-name");

const SIGN = document.querySelector(".sign-up-btn");
const LOG = document.querySelector(".log-in-btn");


SIGN.addEventListener("click", async (e) => {
  e.preventDefault();

  const res = await fetch("/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: signName.value,
      email: signEmail.value,
      password: signPass.value
    })
  });

  if (res.redirected) {
    window.location.href = res.url;
  }
});






signUpButton.addEventListener("click", () => {
  container.classList.add("right-panel-active");
});

logInButton.addEventListener("click", () => {
  container.classList.remove("right-panel-active");
});
