const signupForm = document.getElementById("signup-form");

if (signupForm) {
  const loginForm = document.getElementById("login-form");
  const authForms = document.getElementById("auth-forms");
  const profileSection = document.getElementById("profile-section");

  function updateAccountView() {
    const currentUser = JSON.parse(
      localStorage.getItem("charcoalia_current_user"),
    );
    if (currentUser) {
      document.getElementById("profile-name").textContent = currentUser.name;
      document.getElementById("profile-email").textContent = currentUser.email;
      profileSection.hidden = false;
      authForms.hidden = true;
    } else {
      profileSection.hidden = true;
      authForms.hidden = false;
    }
  }

  updateAccountView();

  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fields = ["signup-name", "signup-email", "signup-password"].map(
      (id) => document.getElementById(id),
    );
    const errorEl = document.getElementById("signup-error");
    errorEl.textContent = "";
    fields.forEach((f) => f.classList.toggle("input-error", !f.value.trim()));

    if (fields.some((f) => !f.value.trim())) return;

    const users = JSON.parse(localStorage.getItem("charcoalia_users")) || [];
    const email = fields[1].value.trim().toLowerCase();
    if (users.some((u) => u.email === email)) {
      errorEl.textContent = "Email already registered.";
      return;
    }

    const newUser = {
      name: fields[0].value.trim(),
      email,
      password: fields[2].value,
    };
    users.push(newUser);
    localStorage.setItem("charcoalia_users", JSON.stringify(users));
    localStorage.setItem("charcoalia_current_user", JSON.stringify(newUser));
    signupForm.reset();
    updateAccountView();
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document
      .getElementById("login-email")
      .value.trim()
      .toLowerCase();
    const password = document.getElementById("login-password").value;
    const errorEl = document.getElementById("login-error");
    errorEl.textContent = "";

    const users = JSON.parse(localStorage.getItem("charcoalia_users")) || [];
    const match = users.find(
      (u) => u.email === email && u.password === password,
    );
    if (!match) {
      errorEl.textContent = "Invalid email or password.";
      return;
    }

    localStorage.setItem("charcoalia_current_user", JSON.stringify(match));
    loginForm.reset();
    updateAccountView();
  });

  document.getElementById("logout-btn").addEventListener("click", () => {
    localStorage.removeItem("charcoalia_current_user");
    updateAccountView();
  });

  const tabLogin = document.getElementById("tab-login");
  const tabSignup = document.getElementById("tab-signup");

  function showAuthTab(mode) {
    const isLogin = mode === "login";
    loginForm.hidden = !isLogin;
    signupForm.hidden = isLogin;
    tabLogin.classList.toggle("active", isLogin);
    tabSignup.classList.toggle("active", !isLogin);
  }

  tabLogin.addEventListener("click", () => showAuthTab("login"));
  tabSignup.addEventListener("click", () => showAuthTab("signup"));
  document
    .getElementById("link-to-signup")
    .addEventListener("click", () => showAuthTab("signup"));
  document
    .getElementById("link-to-login")
    .addEventListener("click", () => showAuthTab("login"));
}
