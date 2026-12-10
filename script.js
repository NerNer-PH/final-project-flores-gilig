const DEFAULT_DRAWINGS = [
  {
    id: 1,
    title: "BINI Group Portrait",
    medium: "Charcoal",
    size: "16x20 in",
    price: "₱5,500",
    desc: "Detailed multi-subject charcoal portrait on archival cotton paper.",
    img: "images/bini.jpg",
  },
  {
    id: 2,
    title: "Gambit Study",
    medium: "Charcoal",
    size: "11x14 in",
    price: "₱3,800",
    desc: "High-contrast dramatic charcoal character portrait.",
    img: "images/gambit.jpg",
  },
  {
    id: 3,
    title: "La La Land Duo",
    medium: "Graphite",
    size: "11x14 in",
    price: "₱3,500",
    desc: "Dual cinema portrait rendered in layered 2H–8B graphite.",
    img: "images/lalaland.jpg",
  },
  {
    id: 4,
    title: "Soft Shadows",
    medium: "Charcoal",
    size: "8x10 in",
    price: "₱2,500",
    desc: "Expressive vine and compressed charcoal portrait study.",
    img: "images/portrait1.jpg",
  },
  {
    id: 5,
    title: "Serene Gaze",
    medium: "Graphite",
    size: "8x10 in",
    price: "₱2,400",
    desc: "Delicate realistic graphite portrait with fine hair and skin texture.",
    img: "images/portrait2.jpg",
  },
  {
    id: 6,
    title: "Peeking Stitch",
    medium: "Graphite",
    size: "8x10 in",
    price: "₱2,200",
    desc: "Playful character illustration shaded with smooth graphite blending.",
    img: "images/stitch.jpg",
  },
];

function getDrawings() {
  const saved = JSON.parse(localStorage.getItem("charcoalia_drawings"));
  if (saved) return saved;
  localStorage.setItem("charcoalia_drawings", JSON.stringify(DEFAULT_DRAWINGS));
  return DEFAULT_DRAWINGS;
}

const signupForm = document.getElementById("signup-form");

if (signupForm) {
  const loginForm = document.getElementById("login-form");
  const authForms = document.getElementById("auth-forms");
  const profileSection = document.getElementById("profile-section");
  const tabLogin = document.getElementById("tab-login");
  const tabSignup = document.getElementById("tab-signup");

  function showAuthTab(mode) {
    const isLogin = mode === "login";
    loginForm.hidden = !isLogin;
    signupForm.hidden = isLogin;
    tabLogin.classList.toggle("active", isLogin);
    tabSignup.classList.toggle("active", !isLogin);
    document.getElementById("login-error").textContent = "";
    document.getElementById("signup-error").textContent = "";
  }

  const artistDashboard = document.getElementById("artist-dashboard");
  const customerActivity = document.getElementById("customer-activity");

  function updateAccountView() {
    const currentUser = JSON.parse(
      localStorage.getItem("charcoalia_current_user"),
    );
    profileSection.hidden = !currentUser;
    authForms.hidden = Boolean(currentUser);
    const isArtist =
      currentUser && currentUser.email === "hello@charcoalia.art";
    artistDashboard.hidden = !isArtist;
    customerActivity.hidden = !currentUser || isArtist;
    if (currentUser) {
      document.getElementById("profile-name").textContent = currentUser.name;
      document.getElementById("profile-email").textContent = currentUser.email;
      isArtist ? renderArtistDashboard() : renderCustomerActivity(currentUser.email);
    }
    function renderCustomerActivity(email) {
    const orders = (
      JSON.parse(localStorage.getItem("charcoalia_orders")) || []
    ).filter((o) => o.customer === email);
    document.getElementById("customer-orders-list").innerHTML = orders.length
      ? orders
          .map(
            (o) => `<article class="card"><h3>${o.title}</h3>
              <p>${o.price} • Purchased on ${o.date}</p></article>`,
          )
          .join("")
      : "<p>No purchased drawings yet.</p>";

    const comms = (
      JSON.parse(localStorage.getItem("charcoalia_commissions")) || []
    ).filter((c) => c.email.toLowerCase() === email);
    document.getElementById("customer-commissions-list").innerHTML = comms.length
      ? comms
          .map(
            (c) => `<article class="card"><h3>${c.medium} (${c.size})</h3>
              <p>Estimate: ${c.estimate} • Status: <strong>${c.status || "Pending"}</strong></p>
              <p>Submitted: ${c.date}</p></article>`,
          )
          .join("")
      : "<p>No commission requests yet.</p>";
  }
  }

  updateAccountView();

  function renderArtistDashboard() {
    const drawings = getDrawings();
    document.getElementById("artist-drawings-list").innerHTML = drawings
      .map(
        (d) => `<article class="card"><h3>${d.title}</h3>
          <p>${d.medium} • ${d.size} • ${d.price}</p>
          <button type="button" class="btn btn-secondary btn-full" data-del="${d.id}">Delete</button>
        </article>`,
      )
      .join("");

    const comms =
      JSON.parse(localStorage.getItem("charcoalia_commissions")) || [];
    document.getElementById("artist-commissions-list").innerHTML = comms.length
      ? comms
          .map(
            (c, i) => `<article class="card">
              <h3>${c.name} — ${c.medium} (${c.size})</h3>
              <p>Estimate: ${c.estimate} • Status: <strong>${c.status || "Pending"}</strong></p>
              <p>${c.notes || "No notes"}</p>
              <div class="hero-actions">
                <button type="button" class="btn" data-comm="${i}" data-status="Accepted">Accept</button>
                <button type="button" class="btn btn-secondary" data-comm="${i}" data-status="Declined">Decline</button>
              </div>
            </article>`,
          )
          .join("")
      : "<p>No commission requests yet.</p>";
  }

  document
    .getElementById("add-drawing-form")
    .addEventListener("submit", (e) => {
      e.preventDefault();
      const ids = ["art-title", "art-size", "art-price", "art-img", "art-desc"];
      const fields = ids.map((id) => document.getElementById(id));
      fields.forEach((f) => f.classList.toggle("input-error", !f.value.trim()));
      if (fields.some((f) => !f.value.trim())) return;

      const drawings = getDrawings();
      drawings.push({
        id: Date.now(),
        title: fields[0].value.trim(),
        medium: document.getElementById("art-medium").value,
        size: fields[1].value.trim(),
        price: fields[2].value.trim(),
        img: fields[3].value.trim(),
        desc: fields[4].value.trim(),
      });
      localStorage.setItem("charcoalia_drawings", JSON.stringify(drawings));
      e.target.reset();
      renderArtistDashboard();
    });

  document
    .getElementById("artist-drawings-list")
    .addEventListener("click", (e) => {
      const id = Number(e.target.dataset.del);
      if (!id) return;
      const updated = getDrawings().filter((d) => d.id !== id);
      localStorage.setItem("charcoalia_drawings", JSON.stringify(updated));
      renderArtistDashboard();
    });

  document
    .getElementById("artist-commissions-list")
    .addEventListener("click", (e) => {
      const idx = e.target.dataset.comm;
      if (idx === undefined) return;
      const comms =
        JSON.parse(localStorage.getItem("charcoalia_commissions")) || [];
      comms[idx].status = e.target.dataset.status;
      localStorage.setItem("charcoalia_commissions", JSON.stringify(comms));
      renderArtistDashboard();
    });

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
    const users = JSON.parse(localStorage.getItem("charcoalia_users")) || [];
    const match = users.find(
      (u) => u.email === email && u.password === password,
    );
    if (!match) {
      document.getElementById("login-error").textContent =
        "Invalid email or password.";
      return;
    }
    localStorage.setItem("charcoalia_current_user", JSON.stringify(match));
    updateAccountView();
  });

  document.getElementById("logout-btn").addEventListener("click", () => {
    localStorage.removeItem("charcoalia_current_user");
    updateAccountView();
  });

  [tabLogin, document.getElementById("link-to-login")].forEach((el) =>
    el.addEventListener("click", () => showAuthTab("login")),
  );
  [tabSignup, document.getElementById("link-to-signup")].forEach((el) =>
    el.addEventListener("click", () => showAuthTab("signup")),
  );
}

const galleryGrid = document.getElementById("gallery-grid");

if (galleryGrid) {
  const drawings = getDrawings();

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
    const user = JSON.parse(localStorage.getItem("charcoalia_current_user"));
    const msgEl = document.getElementById("modal-msg");
    if (!user) {
      msgEl.textContent = "Please log in on the Account page first.";
      return;
    }
    const orders = JSON.parse(localStorage.getItem("charcoalia_orders")) || [];
    orders.push({
      customer: user.email,
      title: selectedArt.title,
      price: selectedArt.price,
      date: new Date().toLocaleDateString(),
    });
    localStorage.setItem("charcoalia_orders", JSON.stringify(orders));
    msgEl.textContent = `Order placed for "${selectedArt.title}"!`;
  });
}

const commissionForm = document.getElementById("commission-form");

if (commissionForm) {
  const currentUser = JSON.parse(
    localStorage.getItem("charcoalia_current_user"),
  );
  if (currentUser) {
    document.getElementById("comm-name").value = currentUser.name;
    document.getElementById("comm-email").value = currentUser.email;
  }

  const [mediumEl, sizeEl, customBox, widthEl, heightEl, priceEl, sizeErrorEl] =
    [
      "comm-medium",
      "comm-size",
      "custom-size-fields",
      "comm-width",
      "comm-height",
      "price-estimate",
      "size-error",
    ].map((id) => document.getElementById(id));
  const basePrices = { "8x10": 2000, "11x14": 3300, "16x20": 5000 };
  const mediumFees = { Graphite: 0, Charcoal: 500, Mixed: 700 };
  const isValidCustomSize = () =>
    [widthEl.value, heightEl.value].every(
      (v) => Number(v) >= 5 && Number(v) <= 36,
    );

  function updateCommissionPrice() {
    const isCustom = sizeEl.value === "custom";
    customBox.hidden = !isCustom;
    sizeErrorEl.textContent = "";
    if (isCustom && !isValidCustomSize()) {
      sizeErrorEl.textContent =
        "Width and height must be between 5 and 36 inches.";
      priceEl.textContent = "—";
      return;
    }
    const sizeCost = isCustom
      ? Math.round(Number(widthEl.value) * Number(heightEl.value) * 15) + 700
      : basePrices[sizeEl.value];
    const total = sizeCost + mediumFees[mediumEl.value];
    priceEl.textContent = `₱${total.toLocaleString()}`;
  }

  [mediumEl, sizeEl, widthEl, heightEl].forEach((el) =>
    el.addEventListener("input", updateCommissionPrice),
  );

  const photoInput = document.getElementById("comm-photo");
  const photoError = document.getElementById("photo-error");
  const photoPreview = document.getElementById("photo-preview");
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

  function isValidPhoto() {
    const file = photoInput.files[0];
    if (!file) return false;
    return allowedTypes.includes(file.type);
  }

  photoInput.addEventListener("change", () => {
    photoError.textContent = "";
    photoPreview.hidden = true;
    const file = photoInput.files[0];
    if (!file) return;

    if (!allowedTypes.includes(file.type)) {
      photoError.textContent = "Please upload a .jpg, .png, or .webp image.";
      photoInput.value = "";
      return;
    }

    photoPreview.src = URL.createObjectURL(file);
    photoPreview.hidden = false;
  });

  commissionForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const [nameEl, emailEl, msgEl] = [
      "comm-name",
      "comm-email",
      "comm-msg",
    ].map((id) => document.getElementById(id));
    [nameEl, emailEl].forEach((f) =>
      f.classList.toggle("input-error", !f.value.trim()),
    );
    if (!nameEl.value.trim() || !emailEl.value.trim()) return;
    if (sizeEl.value === "custom" && !isValidCustomSize()) return;
    if (!isValidPhoto()) {
      photoError.textContent =
        "Please upload a valid .jpg, .png, or .webp image.";
      return;
    }

    const commissions =
      JSON.parse(localStorage.getItem("charcoalia_commissions")) || [];
    const chosenSize =
      sizeEl.value === "custom"
        ? `${widthEl.value}x${heightEl.value} in`
        : sizeEl.value;
    commissions.push({
      name: nameEl.value.trim(),
      email: emailEl.value.trim(),
      medium: mediumEl.value,
      size: chosenSize,
      estimate: priceEl.textContent,
      notes: document.getElementById("comm-notes").value.trim(),
      date: new Date().toLocaleDateString(),
    });
    localStorage.setItem("charcoalia_commissions", JSON.stringify(commissions));
    commissionForm.reset();
    photoPreview.hidden = true;
    updateCommissionPrice();
    msgEl.textContent = "Commission request submitted! We will email you soon.";
  });
}
