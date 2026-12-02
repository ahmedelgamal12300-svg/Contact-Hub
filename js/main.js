// ! Variables --------------------------

const fullName = document.getElementById("fullName");
const phoneNumber = document.getElementById("phoneNumber");
const emailAddress = document.getElementById("emailAddress");
const address = document.getElementById("address");
const group = document.getElementById("group");
const notes = document.getElementById("notes");
const isFavorite = document.getElementById("isFavorite");
const isEmergency = document.getElementById("isEmergency");

const saveContactBtn = document.getElementById("saveContactBtn");
const updateContactBtn = document.getElementById("updateContactBtn");

let contactsData = JSON.parse(localStorage.getItem("contacts")) || [];
let updatedIndex;

const searchInput = document.getElementById("searchInput");

// ! Events -----------------------------

saveContactBtn.addEventListener("click", addNewContact);

updateContactBtn.addEventListener("click", updateContact);

searchInput.addEventListener("input", searchContacts);

// ! Functions --------------------------

function addNewContact() {
  const contact = {
    fullName: fullName.value.trim(),
    phone: phoneNumber.value.trim(),
    email: emailAddress.value.trim(),
    address: address.value.trim(),
    group: group.value,
    notes: notes.value.trim(),
    isFav: isFavorite.checked,
    isEmergency: isEmergency.checked,
  };

  contactsData.push(contact);

  localStorage.setItem("contacts", JSON.stringify(contactsData));

  clearModelData();
  hideModel();

  Swal.fire({
    title: "Added New Contact Successfully",
    text: `Contact ${contact.fullName} has been added successfully`,
    icon: "success",
    timer: 2000,
    showConfirmButton: false,
  });

  displayContact();
}

function clearModelData() {
  fullName.value = "";
  phoneNumber.value = "";
  emailAddress.value = "";
  address.value = "";
  group.value = "";
  notes.value = "";

  isFavorite.checked = false;
  isEmergency.checked = false;

  saveContactBtn.classList.replace("d-none", "d-flex");
  updateContactBtn.classList.replace("d-flex", "d-none");

  document.getElementById("contactModalLabel").innerHTML = "Add Contact";
}

function hideModel() {
  const myModel = document.getElementById("contactModal");

  const instant = bootstrap.Modal.getOrCreateInstance(myModel);

  instant.hide();
}

function displayContact() {
  let contactsCard = "";
  let favCards = "";
  let emergencyCard = "";

  let favCount = 0;
  let emergencyCount = 0;

  for (let i = 0; i < contactsData.length; i++) {
    const avatar = createAvatar(contactsData[i].fullName);

    if (contactsData[i].isFav) {
      favCount++;

      favCards += `
        <div class="sidebar-contact-card">

          <div
            class="sidebar-contact-avatar"
            style="background:${avatar.color}"
          >
            ${avatar.name}
          </div>

          <div class="sidebar-contact-info">
            <h5>${contactsData[i].fullName}</h5>
            <p>${contactsData[i].phone}</p>
          </div>

          <a
            href="tel:${contactsData[i].phone}"
            class="sidebar-call-btn text-decoration-none favorites-call"
          >
            <i class="fas fa-phone"></i>
          </a>

        </div>
      `;
    }

    if (contactsData[i].isEmergency) {
      emergencyCount++;

      emergencyCard += `
        <div class="sidebar-contact-card">

          <div
            class="sidebar-contact-avatar"
            style="background:${avatar.color}"
          >
            ${avatar.name}
          </div>

          <div class="sidebar-contact-info">
            <h5>${contactsData[i].fullName}</h5>
            <p>${contactsData[i].phone}</p>
          </div>

          <a
            href="tel:${contactsData[i].phone}"
            class="sidebar-call-btn text-decoration-none emergency-call"
          >
            <i class="fas fa-phone"></i>
          </a>

        </div>
      `;
    }

    contactsCard += `
      <div class="col-md-6">

        <div class="contact-card">

          <div class="contact-header">

            <div
              class="contact-avatar ${
                contactsData[i].isFav ? "favorite" : ""
              } ${contactsData[i].isEmergency ? "emergency" : ""}"
              style="background:${avatar.color}"
            >
              ${avatar.name}
            </div>

            <div class="contact-info">
              <h4>${contactsData[i].fullName}</h4>
            </div>

          </div>


          <div class="contact-details">

            <div class="contact-detail phone">
              <i class="fas fa-phone"></i>
              <span>${contactsData[i].phone}</span>
            </div>

            <div class="contact-detail email">
              <i class="fas fa-envelope"></i>
              <span>${contactsData[i].email || "No email"}</span>
            </div>

            <div class="contact-detail address">
              <i class="fas fa-map-marker-alt"></i>
              <span>${contactsData[i].address || "No address"}</span>
            </div>

          </div>


          <div class="contact-tags">

            <span class="tag other">
              ${contactsData[i].group}
            </span>

            <span class="tag emergency ${
              contactsData[i].isEmergency ? "d-flex" : "d-none"
            }">
              <i class="fas fa-heartbeat"></i> Emergency
            </span>

          </div>


          <div class="contact-actions">

            <a
              href="tel:${contactsData[i].phone}"
              class="contact-action text-decoration-none call"
              title="Call"
            >
              <i class="fas fa-phone"></i>
            </a>

            <a
              href="${
                contactsData[i].email ? `mailto:${contactsData[i].email}` : "#"
              }"
              class="contact-action text-decoration-none email"
              title="Email"
              ${contactsData[i].email ? "" : 'onclick="return false"'}
            >
              <i class="fas fa-envelope"></i>
            </a>

            <button
              class="contact-action favorite ${
                contactsData[i].isFav ? "active" : ""
              }"
              title="Favorite"
              onclick="toggleIsFavorite(${i})"
            >
              <i class="far fa-star"></i>
            </button>

            <button
              class="contact-action emergency ${
                contactsData[i].isEmergency ? "active" : ""
              }"
              title="Emergency"
              onclick="toggleIsEmergency(${i})"
            >
              <i class="far fa-heart"></i>
            </button>

            <button
              class="contact-action"
              data-bs-toggle="modal"
              data-bs-target="#contactModal"
              title="Edit"
              onclick="setUpdateContact(${i})"
            >
              <i class="fas fa-edit"></i>
            </button>

            <button
              class="contact-action delete"
              title="Delete"
              onclick="deleteContact(${i})"
            >
              <i class="fas fa-trash"></i>
            </button>

          </div>

        </div>

      </div>
    `;
  }

  document.getElementById("rowData").innerHTML = contactsCard;
  document.getElementById("totalContacts").textContent = contactsData.length;
  document.getElementById("contactsCount").textContent = contactsData.length;
  document.getElementById("favoritesCount").textContent = favCount;
  document.getElementById("emergencyCount").textContent = emergencyCount;
  document.getElementById("favoritesList").innerHTML = favCards;
  document.getElementById("emergencyList").innerHTML = emergencyCard;
}

function toggleIsFavorite(index) {
  contactsData[index].isFav = !contactsData[index].isFav;

  localStorage.setItem("contacts", JSON.stringify(contactsData));

  if (searchInput.value.trim() !== "") {
    searchContacts();
    updateSidebar();
  } else {
    displayContact();
  }
}

function toggleIsEmergency(index) {
  contactsData[index].isEmergency = !contactsData[index].isEmergency;

  localStorage.setItem("contacts", JSON.stringify(contactsData));

  if (searchInput.value.trim() !== "") {
    searchContacts();
    updateSidebar();
  } else {
    displayContact();
  }
}

function createAvatar(fullName) {
  const avatar = {
    color: generateRandomColor(fullName),

    name: fullName
      .trim()
      .split(" ")
      .filter((word) => word.length > 0)
      .map(function (word) {
        return word[0];
      })
      .slice(0, 2)
      .join("")
      .toUpperCase(),
  };

  return avatar;
}


function searchContacts() {
  let searchTerm = searchInput.value.trim().toLowerCase();

  let allContacts = "";

  let resultsCount = 0;

  for (let i = 0; i < contactsData.length; i++) {
    const contactName = (contactsData[i].fullName || "").toLowerCase();

    const contactEmail = (contactsData[i].email || "").toLowerCase();

    const contactPhone = (contactsData[i].phone || "").toLowerCase();

    if (
      contactName.includes(searchTerm) ||
      contactEmail.includes(searchTerm) ||
      contactPhone.includes(searchTerm)
    ) {
      resultsCount++;

      const avatar = createAvatar(contactsData[i].fullName);

      allContacts += `
        <div class="col-md-6">

          <div class="contact-card">

            <div class="contact-header">

              <div
                class="contact-avatar ${
                  contactsData[i].isEmergency ? "emergency" : ""
                } ${contactsData[i].isFav ? "favorite" : ""}"
                style="background:${avatar.color}"
              >
                ${avatar.name}
              </div>

              <div class="contact-info">
                <h4>${contactsData[i].fullName}</h4>
              </div>

            </div>


            <div class="contact-details">

              <div class="contact-detail phone">
                <i class="fas fa-phone"></i>
                <span>${contactsData[i].phone}</span>
              </div>

              <div class="contact-detail email">
                <i class="fas fa-envelope"></i>
                <span>${contactsData[i].email || "No email"}</span>
              </div>

              <div class="contact-detail address">
                <i class="fas fa-map-marker-alt"></i>
                <span>${contactsData[i].address || "No address"}</span>
              </div>

            </div>


            <div class="contact-tags">

              <span class="tag other">
                ${contactsData[i].group}
              </span>

              <span class="tag emergency ${
                contactsData[i].isEmergency ? "d-flex" : "d-none"
              }">
                <i class="fas fa-heartbeat"></i> Emergency
              </span>

            </div>


            <div class="contact-actions">

              <a
                href="tel:${contactsData[i].phone}"
                class="contact-action text-decoration-none call"
                title="Call"
              >
                <i class="fas fa-phone"></i>
              </a>

              <a
                href="${
                  contactsData[i].email
                    ? `mailto:${contactsData[i].email}`
                    : "#"
                }"
                class="contact-action text-decoration-none email"
                title="Email"
                ${contactsData[i].email ? "" : 'onclick="return false"'}
              >
                <i class="fas fa-envelope"></i>
              </a>

              <button
                class="contact-action favorite ${
                  contactsData[i].isFav ? "active" : ""
                }"
                title="Favorite"
                onclick="toggleIsFavorite(${i})"
              >
                <i class="far fa-star"></i>
              </button>

              <button
                class="contact-action emergency ${
                  contactsData[i].isEmergency ? "active" : ""
                }"
                title="Emergency"
                onclick="toggleIsEmergency(${i})"
              >
                <i class="far fa-heart"></i>
              </button>

              <button
                class="contact-action"
                title="Edit"
                onclick="setUpdateContact(${i})"
                data-bs-toggle="modal"
                data-bs-target="#contactModal"
              >
                <i class="fas fa-edit"></i>
              </button>

              <button
                class="contact-action delete"
                title="Delete"
                onclick="deleteContact(${i})"
              >
                <i class="fas fa-trash"></i>
              </button>

            </div>

          </div>

        </div>
      `;
    }
  }

  document.getElementById("rowData").innerHTML = allContacts;

  // Update Search Results Count
  document.getElementById("contactsCount").textContent = resultsCount;

  // Update Total Contacts
  document.getElementById("totalContacts").textContent = contactsData.length;
}

function generateRandomColor(fullName) {
  const colors = [
    "#6366F1",
    "#3B82F6",
    "#F97316",
    "#EF4444",
    "#EC4899",
    "#EAB308",
    "#10B981",
    "#8B5CF6",
    "#14B8A6",
    "#F43F5E",
    "#0EA5E9",
    "#A855F7",
  ];

  // Generate stable color based on name
  let hash = 0;

  for (let i = 0; i < fullName.length; i++) {
    hash = fullName.charCodeAt(i) + ((hash << 5) - hash);
  }

  const colorIndex = Math.abs(hash) % colors.length;

  return colors[colorIndex];
}


function deleteContact(index) {
  Swal.fire({
    title: `Are you sure you want to delete (${contactsData[index].fullName})?`,

    text: "You won't be able to revert this action!",

    icon: "warning",

    showCancelButton: true,

    confirmButtonColor: "#3085d6",

    cancelButtonColor: "#d33",

    confirmButtonText: "Yes, delete!",
  }).then((result) => {
    if (result.isConfirmed) {
      contactsData.splice(index, 1);

      localStorage.setItem("contacts", JSON.stringify(contactsData));

      displayContact();

      Swal.fire({
        title: "Deleted!",

        text: "Contact has been deleted.",

        icon: "success",

        timer: 2000,

        showConfirmButton: false,
      });
    }
  });
}


function setUpdateContact(index) {
  fullName.value = contactsData[index].fullName;

  phoneNumber.value = contactsData[index].phone;

  emailAddress.value = contactsData[index].email;

  address.value = contactsData[index].address;

  group.value = contactsData[index].group;

  notes.value = contactsData[index].notes;

  isFavorite.checked = contactsData[index].isFav;

  isEmergency.checked = contactsData[index].isEmergency;

  saveContactBtn.classList.replace("d-flex", "d-none");

  updateContactBtn.classList.replace("d-none", "d-flex");

  document.getElementById("contactModalLabel").innerHTML = "Edit Contact";

  updatedIndex = index;
}


function updateContact() {
  const editedContact = {
    fullName: fullName.value.trim(),

    phone: phoneNumber.value.trim(),

    email: emailAddress.value.trim(),

    address: address.value.trim(),

    group: group.value,

    notes: notes.value.trim(),

    isFav: isFavorite.checked,

    isEmergency: isEmergency.checked,
  };

  contactsData.splice(updatedIndex, 1, editedContact);

  localStorage.setItem("contacts", JSON.stringify(contactsData));

  displayContact();

  clearModelData();

  hideModel();
}


function updateSidebar() {
  let favCards = "";
  let emergencyCard = "";

  let favCount = 0;
  let emergencyCount = 0;

  for (let i = 0; i < contactsData.length; i++) {
    const avatar = createAvatar(contactsData[i].fullName);

    if (contactsData[i].isFav) {
      favCount++;

      favCards += `
        <div class="sidebar-contact-card">

          <div
            class="sidebar-contact-avatar"
            style="background:${avatar.color}"
          >
            ${avatar.name}
          </div>

          <div class="sidebar-contact-info">
            <h5>${contactsData[i].fullName}</h5>
            <p>${contactsData[i].phone}</p>
          </div>

          <a
            href="tel:${contactsData[i].phone}"
            class="sidebar-call-btn text-decoration-none favorites-call"
          >
            <i class="fas fa-phone"></i>
          </a>

        </div>
      `;
    }

    if (contactsData[i].isEmergency) {
      emergencyCount++;

      emergencyCard += `
        <div class="sidebar-contact-card">

          <div
            class="sidebar-contact-avatar"
            style="background:${avatar.color}"
          >
            ${avatar.name}
          </div>

          <div class="sidebar-contact-info">
            <h5>${contactsData[i].fullName}</h5>
            <p>${contactsData[i].phone}</p>
          </div>

          <a
            href="tel:${contactsData[i].phone}"
            class="sidebar-call-btn text-decoration-none emergency-call"
          >
            <i class="fas fa-phone"></i>
          </a>

        </div>
      `;
    }
  }

  document.getElementById("favoritesList").innerHTML = favCards;

  document.getElementById("emergencyList").innerHTML = emergencyCard;

  document.getElementById("favoritesCount").textContent = favCount;

  document.getElementById("emergencyCount").textContent = emergencyCount;
}



displayContact();
