const DEFAULT_DRAWINGS = [
  {
    id: 1,
    title: "BINI Group Portrait",
    medium: "Mixed",
    size: "16x20 in",
    price: "₱5,500",
    desc: "Detailed multi-subject charcoal and graphite portrait on 200 gsm vellum board.",
    img: "images/bini.jpg",
    sold: false,
  },
  {
    id: 2,
    title: "Gambit Study",
    medium: "Charcoal",
    size: "11x14 in",
    price: "₱3,800",
    desc: "High-contrast dramatic charcoal character portrait on 200 gsm vellum board.",
    img: "images/gambit.jpg",
    sold: false,
  },
  {
    id: 3,
    title: "La La Land Duo",
    medium: "Graphite",
    size: "11x14 in",
    price: "₱3,500",
    desc: "Dual cinema portrait rendered in layered 2H–8B graphite on 200 gsm vellum board.",
    img: "images/lalaland.jpg",
    sold: false,
  },
  {
    id: 4,
    title: "Soft Shadows",
    medium: "Charcoal",
    size: "8x10 in",
    price: "₱2,500",
    desc: "Expressive vine and compressed charcoal portrait study on 200 gsm vellum board.",
    img: "images/portrait1.jpg",
    sold: false,
  },
  {
    id: 5,
    title: "Serene Gaze",
    medium: "Charcoal",
    size: "8x10 in",
    price: "₱2,400",
    desc: "Delicate realistic charcoal portrait with fine hair and skin texture on 200 gsm vellum board.",
    img: "images/portrait2.jpg",
    sold: false,
  },
  {
    id: 6,
    title: "Peeking Stitch",
    medium: "Charcoal",
    size: "8x10 in",
    price: "₱2,200",
    desc: "Playful character illustration shaded with smooth charcoal blending on 200 gsm vellum board.",
    img: "images/stitch.jpg",
    sold: false,
  },
];

function getDrawings() {
  const saved = JSON.parse(localStorage.getItem("charcoalia_drawings_v2"));
  if (saved) return saved;
  localStorage.setItem(
    "charcoalia_drawings_v2",
    JSON.stringify(DEFAULT_DRAWINGS),
  );
  return DEFAULT_DRAWINGS;
}

function parsePrice(priceStr) {
  return Number(String(priceStr).replace(/[^0-9.]/g, "")) || 0;
}

function ensureAdminAccount() {
  const users = JSON.parse(localStorage.getItem("charcoalia_users")) || [];
  if (!users.some((u) => u.email === "charcoalia@gmail.com")) {
    users.push({
      name: "Charcoalia Studio",
      email: "charcoalia@gmail.com",
      password: "charcoaliaadmin",
    });
    localStorage.setItem("charcoalia_users", JSON.stringify(users));
  }
}

ensureAdminAccount();

const statusBanner = document.getElementById("studio-status-banner");
if (statusBanner) {
  const status = localStorage.getItem("charcoalia_booking_status") || "open";
  statusBanner.textContent =
    status === "full"
      ? "Commission Slots: Full — Booking Next Month"
      : "Commission Slots: Open — Accepting Requests";
}

const signupForm = document.getElementById("signup-form");

if (signupForm) {
  const loginForm = document.getElementById("login-form");
  const authForms = document.getElementById("auth-forms");
  const profileSection = document.getElementById("profile-section");
  const artistDashboard = document.getElementById("artist-dashboard");
  const customerActivity = document.getElementById("customer-activity");
  const statusSelect = document.getElementById("studio-status-select");

  if (statusSelect) {
    statusSelect.value =
      localStorage.getItem("charcoalia_booking_status") || "open";
    statusSelect.addEventListener("change", () => {
      localStorage.setItem("charcoalia_booking_status", statusSelect.value);
    });
  }

  function showAuthTab(mode) {
    const isLogin = mode === "login";
    loginForm.hidden = !isLogin;
    signupForm.hidden = isLogin;
    document.getElementById("login-error").textContent = "";
    document.getElementById("signup-error").textContent = "";
  }

  function updateAccountView() {
    const currentUser = JSON.parse(
      localStorage.getItem("charcoalia_current_user"),
    );
    profileSection.hidden = !currentUser;
    authForms.hidden = Boolean(currentUser);
    const isArtist =
      currentUser && currentUser.email === "charcoalia@gmail.com";
    artistDashboard.hidden = !isArtist;
    customerActivity.hidden = !currentUser || isArtist;
    if (currentUser) {
      document.getElementById("profile-name").textContent = currentUser.name;
      document.getElementById("profile-email").textContent = currentUser.email;
      isArtist
        ? renderArtistDashboard()
        : renderCustomerActivity(currentUser.email);
    }
  }

  updateAccountView();

  window.addEventListener("storage", () => {
    updateAccountView();
  });

  function renderCustomerActivity(email) {
    const allOrders =
      JSON.parse(localStorage.getItem("charcoalia_orders")) || [];
    const userOrders = allOrders
      .map((o, index) => ({ ...o, index }))
      .filter((o) => o.customer === email);

    document.getElementById("customer-orders-list").innerHTML =
      userOrders.length
        ? userOrders
            .map(
              (o) => `<article class="card"><h3>${o.title}</h3>
                <p>${o.price} • Purchased on ${o.date}</p>
                <button type="button" class="btn btn-secondary btn-full" data-cancel-order="${o.index}">Cancel Order</button></article>`,
            )
            .join("")
        : "<p>No purchased drawings yet.</p>";

    const allComms =
      JSON.parse(localStorage.getItem("charcoalia_commissions")) || [];
    const userComms = allComms
      .map((c, index) => ({ ...c, index }))
      .filter((c) => c.email.toLowerCase() === email.toLowerCase());

    document.getElementById("customer-commissions-list").innerHTML =
      userComms.length
        ? userComms
            .map(
              (c) => `<article class="card"><h3>${c.medium} (${c.size})</h3>
                <p>Estimate: ${c.estimate} • Status: <strong>${c.status || "Pending"}</strong></p>
                <p>Submitted: ${c.date}</p>
                ${
                  !c.status || c.status === "Pending"
                    ? `<button type="button" class="btn btn-secondary btn-full" data-cancel-comm="${c.index}">Cancel Request</button>`
                    : ""
                }</article>`,
            )
            .join("")
        : "<p>No commission requests yet.</p>";
  }

  document
    .getElementById("customer-orders-list")
    .addEventListener("click", (e) => {
      const idx = e.target.dataset.cancelOrder;
      if (idx === undefined) return;
      const orders =
        JSON.parse(localStorage.getItem("charcoalia_orders")) || [];
      const [removed] = orders.splice(Number(idx), 1);
      localStorage.setItem("charcoalia_orders", JSON.stringify(orders));

      if (removed) {
        const drawings = getDrawings();
        const art = drawings.find((d) => d.title === removed.title);
        if (art) art.sold = false;
        localStorage.setItem("charcoalia_drawings_v2", JSON.stringify(drawings));
      }

      const currentUser = JSON.parse(
        localStorage.getItem("charcoalia_current_user"),
      );
      if (currentUser) renderCustomerActivity(currentUser.email);
    });

  document
    .getElementById("customer-commissions-list")
    .addEventListener("click", (e) => {
      const idx = e.target.dataset.cancelComm;
      if (idx === undefined) return;
      const comms =
        JSON.parse(localStorage.getItem("charcoalia_commissions")) || [];
      comms.splice(Number(idx), 1);
      localStorage.setItem("charcoalia_commissions", JSON.stringify(comms));
      const currentUser = JSON.parse(
        localStorage.getItem("charcoalia_current_user"),
      );
      if (currentUser) renderCustomerActivity(currentUser.email);
    });

  function renderArtistDashboard() {
    const drawings = getDrawings();
    document.getElementById("artist-drawings-list").innerHTML = drawings
      .map(
        (d) => `<article class="card">
          <h3>${d.title} ${d.sold ? '<span class="sold-badge">Sold</span>' : ""}</h3>
          <p>${d.medium} • ${d.size} • ${d.price}</p>
          <div class="hero-actions">
            <button type="button" class="btn" data-edit="${d.id}">Edit</button>
            ${d.sold ? `<button type="button" class="btn btn-secondary" data-relist="${d.id}">Relist</button>` : ""}
            <button type="button" class="btn btn-secondary" data-del="${d.id}">Delete</button>
          </div>
        </article>`,
      )
      .join("");

    const allComms =
      JSON.parse(localStorage.getItem("charcoalia_commissions")) || [];
    const activeComms = allComms
      .map((c, index) => ({ ...c, index }))
      .filter((c) => c.status !== "Declined");

    document.getElementById("artist-commissions-list").innerHTML =
      activeComms.length
        ? activeComms
            .map(
              (c) => `<article class="card">
              <h3>${c.name} — ${c.medium} (${c.size})</h3>
              <p>Estimate: ${c.estimate} • Status: <strong>${c.status || "Pending"}</strong></p>
              <p>${c.notes || "No notes"}</p>
              <div class="hero-actions">
                <button type="button" class="btn" data-comm="${c.index}" data-status="Accepted">Accept</button>
                <button type="button" class="btn btn-secondary" data-comm="${c.index}" data-status="Declined">Decline</button>
              </div>
            </article>`,
            )
            .join("")
        : "<p>No active commission requests.</p>";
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
      const editId = Number(document.getElementById("edit-drawing-id").value);

      if (editId) {
        const target = drawings.find((d) => d.id === editId);
        if (target) {
          target.title = fields[0].value.trim();
          target.medium = document.getElementById("art-medium").value;
          target.size = fields[1].value.trim();
          target.price = fields[2].value.trim();
          target.img = fields[3].value.trim();
          target.desc = fields[4].value.trim();
        }
      } else {
        drawings.push({
          id: Date.now(),
          title: fields[0].value.trim(),
          medium: document.getElementById("art-medium").value,
          size: fields[1].value.trim(),
          price: fields[2].value.trim(),
          img: fields[3].value.trim(),
          desc: fields[4].value.trim(),
          sold: false,
        });
      }

      localStorage.setItem("charcoalia_drawings_v2", JSON.stringify(drawings));
      document.getElementById("edit-drawing-id").value = "";
      document.getElementById("drawing-form-title").textContent =
        "Add Premade Drawing";
      document.getElementById("save-drawing-btn").textContent =
        "Add to Gallery";
      e.target.reset();
      renderArtistDashboard();
    });

  document
    .getElementById("artist-drawings-list")
    .addEventListener("click", (e) => {
      const editId = Number(e.target.dataset.edit);
      if (editId) {
        const item = getDrawings().find((d) => d.id === editId);
        if (!item) return;
        document.getElementById("edit-drawing-id").value = item.id;
        document.getElementById("art-title").value = item.title;
        document.getElementById("art-medium").value = item.medium;
        document.getElementById("art-size").value = item.size;
        document.getElementById("art-price").value = item.price;
        document.getElementById("art-img").value = item.img;
        document.getElementById("art-desc").value = item.desc;
        document.getElementById("drawing-form-title").textContent =
          "Edit Premade Drawing";
        document.getElementById("save-drawing-btn").textContent =
          "Update Drawing";
        document
          .getElementById("add-drawing-form")
          .scrollIntoView({ behavior: "smooth" });
        return;
      }

      const relistId = Number(e.target.dataset.relist);
      if (relistId) {
        const drawings = getDrawings();
        const target = drawings.find((d) => d.id === relistId);
        if (target) target.sold = false;
        localStorage.setItem("charcoalia_drawings_v2", JSON.stringify(drawings));

        const orders =
          JSON.parse(localStorage.getItem("charcoalia_orders")) || [];
        const updatedOrders = target
          ? orders.filter((o) => o.title !== target.title)
          : orders;
        localStorage.setItem("charcoalia_orders", JSON.stringify(updatedOrders));

        renderArtistDashboard();
        return;
      }

      const delId = Number(e.target.dataset.del);
      if (!delId) return;
      const updated = getDrawings().filter((d) => d.id !== delId);
      localStorage.setItem("charcoalia_drawings_v2", JSON.stringify(updated));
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
    const fields = [
      "signup-name",
      "signup-email",
      "signup-password",
      "signup-confirm",
    ].map((id) => document.getElementById(id));
    const errorEl = document.getElementById("signup-error");
    errorEl.textContent = "";
    fields.forEach((f) => f.classList.toggle("input-error", !f.value.trim()));
    if (fields.some((f) => !f.value.trim())) return;

    if (fields[2].value !== fields[3].value) {
      fields[3].classList.add("input-error");
      errorEl.textContent = "Passwords do not match.";
      return;
    }

    const users = JSON.parse(localStorage.getItem("charcoalia_users")) || [];
    const username = fields[0].value.trim();
    const email = fields[1].value.trim().toLowerCase();
    if (users.some((u) => u.email === email)) {
      errorEl.textContent = "Email already registered.";
      return;
    }
    if (users.some((u) => u.name.toLowerCase() === username.toLowerCase())) {
      fields[0].classList.add("input-error");
      errorEl.textContent = "Username already taken.";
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
    document.getElementById("signup-password").type = "password";
    document.getElementById("signup-confirm").type = "password";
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

  document
    .getElementById("link-to-login")
    .addEventListener("click", () => showAuthTab("login"));
  document
    .getElementById("link-to-signup")
    .addEventListener("click", () => showAuthTab("signup"));

  document.getElementById("login-show-pw").addEventListener("change", (e) => {
    document.getElementById("login-password").type = e.target.checked
      ? "text"
      : "password";
  });

  document.getElementById("signup-show-pw").addEventListener("change", (e) => {
    const type = e.target.checked ? "text" : "password";
    document.getElementById("signup-password").type = type;
    document.getElementById("signup-confirm").type = type;
  });
}

const galleryGrid = document.getElementById("gallery-grid");

if (galleryGrid) {
  let activeFilter = "All";
  const searchInput = document.getElementById("gallery-search");
  const sortSelect = document.getElementById("gallery-sort");

  function renderGallery() {
    const drawings = getDrawings();
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    let filtered =
      activeFilter === "All"
        ? [...drawings]
        : drawings.filter((d) => d.medium === activeFilter);

    if (query) {
      filtered = filtered.filter((d) => d.title.toLowerCase().includes(query));
    }

    if (sortSelect && sortSelect.value === "low") {
      filtered.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    } else if (sortSelect && sortSelect.value === "high") {
      filtered.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    }

    document.getElementById("gallery-empty").hidden = filtered.length > 0;
    galleryGrid.innerHTML = filtered
      .map(
        (d) => `
      <article class="card">
        <img src="${d.img}" alt="${d.title}" class="art-thumb" />
        <h3>${d.title} ${d.sold ? '<span class="sold-badge">Sold</span>' : ""}</h3>
        <p>${d.medium} • ${d.price}</p>
        <button type="button" class="btn btn-full" data-id="${d.id}">View Details</button>
      </article>
    `,
      )
      .join("");
  }

  renderGallery();

  window.addEventListener("storage", () => {
    renderGallery();
  });

  if (searchInput) searchInput.addEventListener("input", renderGallery);
  if (sortSelect) sortSelect.addEventListener("change", renderGallery);

  const modal = document.getElementById("artwork-modal");
  const buyBtn = document.getElementById("buy-btn");
  let selectedArt = null;

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelector(".filter-btn.active").classList.remove("active");
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      renderGallery();
    });
  });

  galleryGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-id]");
    if (!btn) return;
    selectedArt = getDrawings().find((d) => d.id === Number(btn.dataset.id));
    document.getElementById("modal-title").textContent = selectedArt.title;
    const modalImg = document.getElementById("modal-img");
    modalImg.src = selectedArt.img;
    modalImg.alt = selectedArt.title;
    document.getElementById("modal-medium").textContent = selectedArt.medium;
    document.getElementById("modal-size").textContent = selectedArt.size;
    document.getElementById("modal-price").textContent = selectedArt.price;
    document.getElementById("modal-desc").textContent = selectedArt.desc;
    document.getElementById("modal-msg").textContent = "";

    const user = JSON.parse(localStorage.getItem("charcoalia_current_user"));
    const isAdmin = user && user.email === "charcoalia@gmail.com";
    buyBtn.disabled = Boolean(selectedArt.sold || isAdmin);
    buyBtn.textContent = selectedArt.sold
      ? "Sold"
      : isAdmin
        ? "Artist Account (Purchase Disabled)"
        : "Buy Drawing";
    const noticeEl = document.getElementById("gallery-notice");
    if (noticeEl) noticeEl.textContent = "";
    modal.showModal();
  });

  document
    .getElementById("close-modal")
    .addEventListener("click", () => modal.close());

  buyBtn.addEventListener("click", () => {
    const user = JSON.parse(localStorage.getItem("charcoalia_current_user"));
    const msgEl = document.getElementById("modal-msg");
    if (!user) {
      msgEl.textContent = "Please log in on the Account page first.";
      return;
    }
    if (user.email === "charcoalia@gmail.com") {
      msgEl.textContent = "Artist accounts cannot purchase gallery drawings.";
      return;
    }
    if (selectedArt.sold) return;

    const drawings = getDrawings();
    const target = drawings.find((d) => d.id === selectedArt.id);
    if (target) target.sold = true;
    localStorage.setItem("charcoalia_drawings_v2", JSON.stringify(drawings));
    selectedArt.sold = true;

    const orders = JSON.parse(localStorage.getItem("charcoalia_orders")) || [];
    orders.push({
      customer: user.email,
      title: selectedArt.title,
      price: selectedArt.price,
      date: new Date().toLocaleDateString(),
    });
    localStorage.setItem("charcoalia_orders", JSON.stringify(orders));

    modal.close();
    renderGallery();
    const noticeEl = document.getElementById("gallery-notice");
    if (noticeEl) {
      noticeEl.textContent = `"${selectedArt.title}" is now marked as Sold and added to your orders!`;
    }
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
  const subjectsEl = document.getElementById("comm-subjects");
  const frameEl = document.getElementById("comm-frame");

  const basePrices = { "8x10": 2000, "11x14": 3300, "16x20": 5000 };
  const mediumFees = { Graphite: 0, Charcoal: 500, Mixed: 700 };
  const subjectFees = { 1: 0, 2: 800, 3: 1500 };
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
    const subjectCost = subjectsEl ? subjectFees[subjectsEl.value] || 0 : 0;
    const frameCost = frameEl && frameEl.checked ? 600 : 0;
    const total =
      sizeCost + mediumFees[mediumEl.value] + subjectCost + frameCost;
    priceEl.textContent = `₱${total.toLocaleString()}`;
  }

  [mediumEl, sizeEl, widthEl, heightEl, subjectsEl, frameEl]
    .filter(Boolean)
    .forEach((el) => el.addEventListener("input", updateCommissionPrice));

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
    const subjectText =
      subjectsEl && subjectsEl.value !== "1"
        ? ` • ${subjectsEl.options[subjectsEl.selectedIndex].text.split(" (")[0]}`
        : "";
    const frameText = frameEl && frameEl.checked ? " • Framed" : "";

    commissions.push({
      name: nameEl.value.trim(),
      email: emailEl.value.trim(),
      medium: `${mediumEl.value}${subjectText}${frameText}`,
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