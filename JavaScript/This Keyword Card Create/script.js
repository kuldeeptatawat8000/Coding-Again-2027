
const form = document.querySelector("form");
const username = document.querySelector("#username");
const role = document.querySelector("#role");
const bio = document.querySelector("#bio");
const image = document.querySelector("#image");
const cards = document.querySelector(".cards");

const userManager = {
  users: [],

  init: function () {
    // Add User
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      this.addUser();
    });

    // Remove User (Event Delegation)
    cards.addEventListener("click", (e) => {
      if (e.target.classList.contains("remove")) {
        const index = Number(e.target.dataset.index);

        this.removerUser(index);
      }
    });
  },

  // Add User
  addUser: function () {
    this.users.push({
      username: username.value,
      role: role.value,
      bio: bio.value,
      image: image.value,
    });

    this.renderUI();
    form.reset();
  },

  // Render UI
  renderUI: function () {
    cards.innerHTML = "";

    this.users.forEach((user, index) => {
      cards.innerHTML += `
        <div class="card">
          <img
            src="${user.image}"
            alt="${user.username}"
          />

          <h1>${user.username}</h1>
          <h2>${user.role}</h2>
          <p>${user.bio}</p>

          <button
            class="remove"
            data-index="${index}"
          >
            Remove Info
          </button>
        </div>
      `;
    });
  },

  // Remove User
  removerUser: function (index) {
    this.users.splice(index, 1);

    this.renderUI();
  },
};

// Initialize
userManager.init();
