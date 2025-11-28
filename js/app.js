let studyPlaces = [
    {
        id: 1,
        name: "Thode Library",
        building: "Thode",
        floor: "2nd Floor",
        features: {
            quiet: true,
            lighting: true,
            outlets: true,
            cafe: false,
            vending: true,
            printing: true,
            computers: true,
            groupTables: false,
            soloCarrels: true,
            whiteboards: false,
            accessibility: true
        },
        hours: {
            monday: { open: "08:00", close: "22:00" },
            tuesday: { open: "08:00", close: "22:00" },
            wednesday: { open: "08:00", close: "22:00" },
            thursday: { open: "08:00", close: "22:00" },
            friday: { open: "08:00", close: "20:00" },
            saturday: { open: "10:00", close: "18:00" },
            sunday: { open: "10:00", close: "18:00" },
        },
        live: { noise: "Quiet", crowd: "Low" },
        reviews: []
    },
];

let currentPlace = null;

/* NAVIGATION */
function navigate(screen) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(screen).classList.add("active");

    document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
    if (screen === "home") document.querySelectorAll(".nav-item")[0].classList.add("active");
    if (screen === "favorites") renderFavorites();
    if (screen === "search") document.querySelectorAll(".nav-item")[2].classList.add("active");

    if (screen === "home") renderHome();
    if (screen === "add-place") renderAddPlace();
}

/* HOME */
function renderHome() {
    const home = document.getElementById("home");
    const q = document.getElementById("searchInput").value.toLowerCase();

    home.innerHTML = "";

    studyPlaces
        .filter(p => p.name.toLowerCase().includes(q))
        .forEach((place, index) => {
            home.innerHTML += `
                <div class="place-card" onclick="openDetails(${index})">
                    <span class="material-icons-outlined place-icon">location_on</span>
                    <div>
                        <h3 class="card-title">${place.name}</h3>
                        <p>${place.building}, ${place.floor}</p>
                    </div>
                </div>
            `;
        });
}


/* SEARCH */
function savePlace() {
    const name = document.getElementById("placeName").value.trim();
    const building = document.getElementById("placeBuilding").value.trim();
    const floor = document.getElementById("placeFloor").value.trim();
    const open = document.getElementById("placeOpen").value;
    const close = document.getElementById("placeClose").value;

    if (!name || !building || !floor) {
        alert("Please fill all fields.");
        return;
    }

    const baseFeatures = studyPlaces[0].features;
    let newFeatures = {};

    Object.keys(baseFeatures).forEach(key => {
        newFeatures[key] = document.getElementById("new_" + key).checked;
    });

    const hours = {
        monday: { open, close },
        tuesday: { open, close },
        wednesday: { open, close },
        thursday: { open, close },
        friday: { open, close },
        saturday: { open, close },
        sunday: { open, close },
    };

    studyPlaces.push({
        id: Date.now(),
        name,
        building,
        floor,
        features: newFeatures,
        hours,
        live: { noise: "Quiet", crowd: "Low" },
        reviews: [],
    });

    navigate("home");
}


/* DETAILS */
function openDetails(index) {
    currentPlace = studyPlaces[index];
    const p = currentPlace;

    navigate("details");

    const d = document.getElementById("details");

    d.innerHTML = `
        <div class="back-btn" onclick="navigate('home')">
        <span class="material-icons-outlined">arrow_back</span> Back
    </div>

    <div class="details-header">
        <h2 class="details-title">${p.name}</h2>
        <span class="material-icons-outlined favorite-icon ${p.favorite ? "active" : ""}"
            onclick="toggleFavorite(${index})">
            ${p.favorite ? "favorite" : "favorite_border"}
        </span>
    </div>

    <p class="details-subtitle">${p.building}, ${p.floor}</p>

        <!-- FEATURES CARD -->
        <div class="card">
            <h3>Features</h3>
            <div class="features-grid">
                ${Object.entries(p.features)
                    .map(([k, v]) => `
                        <div class="feature-item">
                            <span class="material-icons-outlined" style="color:${v ? '#7A003C' : '#CC0033'}">
                                ${v ? "check_circle" : "cancel"}
                            </span>
                            ${k.replace(/([A-Z])/g, ' $1')}
                        </div>
                `).join("")}
            </div>

            <button class="btn-secondary" onclick="openEditFeatures(${index})">
                Edit Features
            </button>
        </div>

        <!-- COMMENT CARD -->
        <div class="card">
            <h3>Comments</h3>

            <div id="commentList">
                ${p.reviews.length === 0 
                    ? "<p>No comments yet.</p>"
                    : p.reviews.map(c => `<p>• ${c}</p>`).join("")}
            </div>

            <textarea id="newComment" class="comment-box" placeholder="Add a comment..."></textarea>
            <button class="btn-primary" onclick="addComment(${index})">Submit Comment</button>
        </div>
    `;
}


/* ADD PLACE */
function renderAddPlace() {
    document.getElementById("add-place").innerHTML = `
        <div class="back-btn" onclick="navigate('home')">
            <span class="material-icons-outlined">arrow_back</span> Back
        </div>

        <h2>Add a New Study Place</h2>

        <div class="card">

            <label>Name</label>
            <input type="text" id="placeName" class="input">

            <label>Building</label>
            <input type="text" id="placeBuilding" class="input">

            <label>Floor</label>
            <input type="text" id="placeFloor" class="input">

            <h3>Features</h3>
            <div class="features-grid">
                ${Object.keys(studyPlaces[0].features).map(key => `
                    <label class="feature-edit-item">
                        <input type="checkbox" id="new_${key}">
                        ${key.replace(/([A-Z])/g, ' $1')}
                    </label>
                `).join("")}
            </div>

            <h3>Hours (same for all days)</h3>
            <label>Open Time</label>
            <input type="time" id="placeOpen" class="input" value="08:00">

            <label>Close Time</label>
            <input type="time" id="placeClose" class="input" value="22:00">

            <button class="btn-primary" onclick="savePlace()">Submit</button>

        </div>
    `;
}


function savePlace() {
    const name = document.getElementById("placeName").value;
    const building = document.getElementById("placeBuilding").value;
    const floor = document.getElementById("placeFloor").value;

    if (!name || !building || !floor) {
        alert("Complete all fields.");
        return;
    }

    studyPlaces.push({
        id: Date.now(),
        name,
        building,
        floor,
        features: {},
        hours: {},
        live: {},
        reviews: []
    });

    navigate("home");
}

/* FILTER MODAL */
function openFilter() {
    document.getElementById("filterModal").style.display = "flex";
}
function closeFilter() {
    document.getElementById("filterModal").style.display = "none";
}

function toggleAccordion(header) {
    document.querySelectorAll(".accordion-content").forEach(c => c.style.display = "none");
    header.parentElement.querySelector(".accordion-content").style.display = "block";
}

/* SORT MODAL */
function openSort() {
    document.getElementById("sortModal").style.display = "flex";
}
function closeSort() {
    document.getElementById("sortModal").style.display = "none";
}

function applySort() {
    const selected = document.querySelector("input[name='sort']:checked");
    if (!selected) return;

    if (selected.value === "alpha") {
        studyPlaces.sort((a, b) => a.name.localeCompare(b.name));
    }

    closeSort();
    renderHome();
}

function openEditFeatures(index) {
    const p = studyPlaces[index];

    document.getElementById("details").innerHTML = `
        <div class="back-btn" onclick="openDetails(${index})">
            <span class="material-icons-outlined">arrow_back</span> Back
        </div>

        <h2 class="details-title">Edit Features</h2>

        <div class="card">
            ${Object.entries(p.features).map(([key, val]) => `
                <label class="feature-edit-item">
                    <input type="checkbox" id="edit_${key}" ${val ? "checked" : ""}>
                    ${key.replace(/([A-Z])/g, ' $1')}
                </label>
            `).join("")}
        </div>

        <button class="btn-primary" onclick="saveEditedFeatures(${index})">Save</button>
    `;
}

function saveEditedFeatures(index) {
    const p = studyPlaces[index];

    Object.keys(p.features).forEach(key => {
        const box = document.getElementById("edit_" + key);
        if (box) p.features[key] = box.checked;
    });

    openDetails(index);
}

function addComment(index) {
    const text = document.getElementById("newComment").value.trim();
    if (text.length === 0) return;

    studyPlaces[index].reviews.push(text);
    openDetails(index);
}
function showSearchDropdown() {
    updateSearchDropdown("");
    document.getElementById("searchDropdown").style.display = "block";
}

function hideSearchDropdown() {
    setTimeout(() => {
        document.getElementById("searchDropdown").style.display = "none";
    }, 150);
}

document.getElementById("searchInput").addEventListener("blur", hideSearchDropdown);

function updateSearchDropdown(filter) {
    const dropdown = document.getElementById("searchDropdown");
    dropdown.innerHTML = "";

    studyPlaces
        .filter(p => p.name.toLowerCase().includes(filter.toLowerCase()))
        .forEach((place, index) => {
            dropdown.innerHTML += `
                <div class="search-dropdown-item" onclick="openDetails(${index})">
                    <span class="material-icons-outlined search-dropdown-item-icon">location_on</span>
                    ${place.name}
                </div>
            `;
        });

    dropdown.style.display = "block";
}

function searchPlaces() {
    const query = document.getElementById("searchInput").value;
    updateSearchDropdown(query);
    renderHome();
}

function toggleFavorite(index) {
    studyPlaces[index].favorite = !studyPlaces[index].favorite;
    saveFavorites();
    openDetails(index);
}

function saveFavorites() {
    localStorage.setItem("favorites", JSON.stringify(
        studyPlaces.map(p => p.favorite)
    ));
}

function loadFavorites() {
    const saved = JSON.parse(localStorage.getItem("favorites"));
    if (!saved) return;

    studyPlaces.forEach((p, i) => {
        p.favorite = saved[i] || false;
    });
}

function renderFavorites() {
    const favScreen = document.getElementById("favorites");
    favScreen.innerHTML = "";

    const favorites = studyPlaces.filter(p => p.favorite);

    if (favorites.length === 0) {
        favScreen.innerHTML = "<p>No favorite places yet.</p>";
        return;
    }

    favorites.forEach((place, index) => {
        favScreen.innerHTML += `
            <div class="place-card" onclick="openDetails(${studyPlaces.indexOf(place)})">
                <span class="material-icons-outlined place-icon">location_on</span>
                <div>
                    <h3 class="card-title">${place.name}</h3>
                    <p>${place.building}, ${place.floor}</p>
                </div>
            </div>
        `;
    });
}


/* INIT */
loadFavorites();
renderHome();

