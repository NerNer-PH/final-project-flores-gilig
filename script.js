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

const galleryGrid = document.getElementById("gallery-grid");

if (galleryGrid) {
  const drawings = [
    {
      id: 1,
      title: "Quiet Gaze",
      medium: "Charcoal",
      size: "11x14 in",
      price: "$120",
      desc: "Expressive vine and compressed charcoal portrait study.",
      img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=500&q=80",
    },
    {
      id: 2,
      title: "Morning Mist",
      medium: "Graphite",
      size: "8x10 in",
      price: "$85",
      desc: "Fine 2H–6B graphite tonal study on cotton paper.",
      img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=500&q=80",
    },
    {
      id: 3,
      title: "Shadow & Smoke",
      medium: "Charcoal",
      size: "16x20 in",
      price: "$180",
      desc: "High-contrast dramatic charcoal figure drawing.",
      img: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=500&q=80",
    },
    {
      id: 4,
      title: "Stillness",
      medium: "Graphite",
      size: "9x12 in",
      price: "$95",
      desc: "Delicate realistic graphite portrait with soft blending.",
      img: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=500&q=80",
    },
  ];

  function renderGallery(filter = "All") {
    const filtered =
      filter === "All" ? drawings : drawings.filter((d) => d.medium === filter);
    document.getElementById("gallery-empty").hidden = filtered.length > 0;
    galleryGrid.innerHTML = filtered
      .map(
        (d) => `
      <article class="card">
        <img src="${d.img}" alt="${d.title}" class="art-thumb" />
        <h3>${d.title}</h3>
        <p>${d.medium} • ${d.price}</p>
        <button type="button" class="btn btn-full" data-id="${d.id}">View Details</button>
      </article>
    `,
      )
      .join("");
  }

  renderGallery();

  const modal = document.getElementById("artwork-modal");
  let selectedArt = null;

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelector(".filter-btn.active").classList.remove("active");
      btn.classList.add("active");
      renderGallery(btn.dataset.filter);
    });
  });

  galleryGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-id]");
    if (!btn) return;
    selectedArt = drawings.find((d) => d.id === Number(btn.dataset.id));
    document.getElementById("modal-title").textContent = selectedArt.title;
    const modalImg = document.getElementById("modal-img");
    modalImg.src = selectedArt.img;
    modalImg.alt = selectedArt.title;
    document.getElementById("modal-medium").textContent = selectedArt.medium;
    document.getElementById("modal-size").textContent = selectedArt.size;
    document.getElementById("modal-price").textContent = selectedArt.price;
    document.getElementById("modal-desc").textContent = selectedArt.desc;
    document.getElementById("modal-msg").textContent = "";
    modal.showModal();
  });

  document
    .getElementById("close-modal")
    .addEventListener("click", () => modal.close());

  document.getElementById("buy-btn").addEventListener("click", () => {
    const orders = JSON.parse(localStorage.getItem("charcoalia_orders")) || [];
    orders.push({
      title: selectedArt.title,
      price: selectedArt.price,
      date: new Date().toLocaleDateString(),
    });
    localStorage.setItem("charcoalia_orders", JSON.stringify(orders));
    document.getElementById("modal-msg").textContent =
      `Order placed for "${selectedArt.title}"!`;
  });
}
