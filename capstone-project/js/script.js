/*************************************
        REGISTER USER
*************************************/
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("regEmail").value;
        const password = document.getElementById("regPassword").value;

        const user = {
            name,
            email,
            password
        };

        localStorage.setItem("user", JSON.stringify(user));

        alert("Registration Successful! Please login.");
        window.location.href = "login.html";
    });
}


/*************************************
        LOGIN USER
*************************************/
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const savedUser = JSON.parse(localStorage.getItem("user"));

        if (
            savedUser &&
            email === savedUser.email &&
            password === savedUser.password
        ) {
            localStorage.setItem("loggedIn", "true");
            window.location.href = "dashboard.html";
        } else {
            alert("Invalid Credentials!");
        }
    });
}


/*************************************
        DASHBOARD PROTECTION
*************************************/
if (window.location.pathname.includes("dashboard.html")) {

    const isLoggedIn = localStorage.getItem("loggedIn");

    if (!isLoggedIn) {
        window.location.replace("login.html");
    }
}


/*************************************
        LOGOUT
*************************************/
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}


/*************************************
        BOOK APPOINTMENT
*************************************/
const appointmentForm = document.getElementById("appointmentForm");

if (appointmentForm) {
    appointmentForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const service = document.getElementById("service").value;
        const date = document.getElementById("date").value;

        const appointment = { service, date };

        let appointments =
            JSON.parse(localStorage.getItem("appointments")) || [];

        appointments.push(appointment);

        localStorage.setItem(
            "appointments",
            JSON.stringify(appointments)
        );

        displayAppointments();
        updateStats();
        appointmentForm.reset();
    });
}


/*************************************
        DISPLAY APPOINTMENTS
*************************************/
function displayAppointments() {

    const list = document.getElementById("appointmentsList");
    if (!list) return;

    const appointments =
        JSON.parse(localStorage.getItem("appointments")) || [];

    list.innerHTML = "";

    appointments.forEach((app, index) => {

        list.innerHTML += `
            <div class="table-card" style="margin-bottom:15px;">
                <strong>${app.service}</strong><br>
                Date: ${app.date}
                <div style="margin-top:10px;">
                    <button onclick="editAppointment(${index})" 
                        class="primary-btn" 
                        style="padding:6px 15px; margin-right:5px;">
                        Edit
                    </button>

                    <button onclick="deleteAppointment(${index})" 
                        style="padding:6px 15px; background:#ef4444; 
                        border:none; border-radius:20px; 
                        color:white; cursor:pointer;">
                        Delete
                    </button>
                </div>
            </div>
        `;
    });

    updateStats();
}


/*************************************
        DELETE APPOINTMENT
*************************************/
function deleteAppointment(index) {

    let appointments =
        JSON.parse(localStorage.getItem("appointments")) || [];

    appointments.splice(index, 1);

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );

    displayAppointments();
}


/*************************************
        EDIT APPOINTMENT
*************************************/
function editAppointment(index) {

    let appointments =
        JSON.parse(localStorage.getItem("appointments")) || [];

    const newService = prompt(
        "Edit Service:",
        appointments[index].service
    );

    const newDate = prompt(
        "Edit Date:",
        appointments[index].date
    );

    if (newService && newDate) {
        appointments[index].service = newService;
        appointments[index].date = newDate;

        localStorage.setItem(
            "appointments",
            JSON.stringify(appointments)
        );

        displayAppointments();
    }
}


/*************************************
        UPDATE DASHBOARD STATS
*************************************/
function updateStats() {

    const totalEl = document.getElementById("totalAppointments");
    if (!totalEl) return;

    const appointments =
        JSON.parse(localStorage.getItem("appointments")) || [];

    totalEl.innerText = appointments.length;
}


/*************************************
        SECTION SWITCHING
*************************************/
function showSection(sectionId, element) {

    document.querySelectorAll(".section-content")
        .forEach(section => section.classList.remove("active-section"));

    document.getElementById(sectionId)
        .classList.add("active-section");

    document.querySelectorAll(".sidebar li")
        .forEach(li => li.classList.remove("active"));

    if (element) {
        element.classList.add("active");
    }
}


/*************************************
        LOAD PROFILE DATA
*************************************/
const savedUser = JSON.parse(localStorage.getItem("user"));

if (savedUser) {

    const navUser = document.getElementById("navUserName");
    if (navUser) navUser.innerText = savedUser.name;

    const nameEl = document.getElementById("profileName");
    if (nameEl) nameEl.innerText = savedUser.name;

    const emailEl = document.getElementById("profileEmail");
    if (emailEl) emailEl.innerText = savedUser.email;

    const initial = document.getElementById("profileInitial");
    if (initial) initial.innerText = savedUser.name.charAt(0).toUpperCase();
}



/*************************************
        AUTO LOAD
*************************************/
displayAppointments();
updateStats();


/*************************************
    EDIT PROFILE MODAL
*************************************/

function openEditModal() {
    const modal = document.getElementById("editModal");
    modal.style.display = "flex";

    const savedUser = JSON.parse(localStorage.getItem("user"));

    document.getElementById("editName").value = savedUser.name;
    document.getElementById("editEmail").value = savedUser.email;
}

function closeEditModal() {
    document.getElementById("editModal").style.display = "none";
}

function saveProfile() {

    const newName = document.getElementById("editName").value.trim();
    const newEmail = document.getElementById("editEmail").value.trim();

    if (!newName || !newEmail) {
        showToast("Please fill all fields", "error");
        return;
    }

    if (!validateEmail(newEmail)) {
        showToast("Invalid email format", "error");
        return;
    }

    let savedUser = JSON.parse(localStorage.getItem("user"));

    savedUser.name = newName;
    savedUser.email = newEmail;

    localStorage.setItem("user", JSON.stringify(savedUser));

    // Update UI instantly (no reload)
    updateProfileUI(savedUser);

    closeEditModal();

    showToast("Profile updated successfully", "success");
}


/*************************************
        HELPER FUNCTIONS
*************************************/

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function updateProfileUI(user) {
    const navUser = document.getElementById("navUserName");
    if (navUser) navUser.innerText = user.name;

    const nameEl = document.getElementById("profileName");
    if (nameEl) nameEl.innerText = user.name;

    const emailEl = document.getElementById("profileEmail");
    if (emailEl) emailEl.innerText = user.email;

    const initial = document.getElementById("profileInitial");
    if (initial) initial.innerText = user.name.charAt(0).toUpperCase();
}

function showToast(message, type = "success") {
    let toast = document.getElementById("toast");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        toast.className = "toast";
        document.body.appendChild(toast);
    }

    toast.innerText = message;
    toast.className = "toast show";

    if (type === "error") {
        toast.classList.add("error");
    } else {
        toast.classList.add("success");
    }

    setTimeout(function () {
        toast.className = toast.className.replace("show", "");
    }, 3000);
}
