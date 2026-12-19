// ==========================================
// CREDVAULT - TASK 4 FRONTEND + BACKEND
// ==========================================

// ---------- 1. API CONFIGURATION ----------

const API_BASE_URL = "https://credvault-backend-8yoy.onrender.com/api";

let isAdmin = !!sessionStorage.getItem("adminToken");
let applications = [];
let certificates = [];


// ---------- 2. STATES ----------

var states = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
    "Chhattisgarh", "Goa", "Gujarat", "Haryana",
    "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
    "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
    "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan",
    "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
    "Uttar Pradesh", "Uttarakhand", "West Bengal",
    "Andaman and Nicobar Islands", "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi", "Jammu and Kashmir", "Ladakh",
    "Lakshadweep", "Puducherry"
];
// ---------- 3. COMMON HELPERS ----------

function $(id) {
    return document.getElementById(id);
}

function cleanId(value) {
    return value.trim().toUpperCase().replace("#", "");
}

function escapeHTML(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

function formatDate(value) {
    if (!value) return "-";

    const date = new Date(value);

    if (isNaN(date.getTime())) return "-";

    return date.toLocaleDateString("en-IN");
}

function showError(id, message) {
    const element = $(id);
    if (element) element.textContent = message;
}

function showOutput(message, type) {
    const output = $("out");

    if (output) {
        output.innerHTML =
            '<div class="msg ' + type + '">' + message + '</div>';
    }
}


// ---------- 4. COMMON API FUNCTION ----------

async function apiRequest(endpoint, options = {}) {

    const token = sessionStorage.getItem("adminToken");

    const headers = {
        "Content-Type": "application/json",
        ...(options.headers || {})
    };

    if (token) {
        headers.Authorization = "Bearer " + token;
    }

    const response = await fetch(
        API_BASE_URL + endpoint, {
            ...options,
            headers
        }
    );

    let data;

    try {
        data = await response.json();
    } catch {
        throw new Error("Invalid response received from server");
    }

    if (response.status === 401 && token) {
        sessionStorage.removeItem("adminToken");
        isAdmin = false;
    }

    if (!response.ok) {
        throw new Error(data.message || "API request failed");
    }

    return data;
}


// ---------- 5. HOME PAGE ----------

function homePage() {

    return `
        <div class="card center">
            <h1>CredVault</h1>

            <div class="tag">
                Certificate Issuing &amp; Verification Platform
            </div>

            <div class="home-btns">
                <button onclick="go('request')">
                    Request Certificate
                </button>

                <button onclick="go('track')">
                    Track Application
                </button>

                <button onclick="go('verify')">
                    Verify Certificate
                </button>
            </div>
        </div>
    `;
}


// ---------- 6. REQUEST CERTIFICATE PAGE ----------

function requestPage() {

    const options = states.map(function(state) {
        return '<option value="' + escapeHTML(state) + '">' +
            escapeHTML(state) + '</option>';
    }).join("");

    return `
        <div class="card">

            <h1>Request Certificate</h1>

            <div id="out"></div>

            <label>Name</label>
            <input type="text" id="name">
            <div class="err" id="e-name"></div>

            <label>Phone</label>
            <input type="text" id="phone"
                inputmode="numeric" maxlength="10">
            <div class="err" id="e-phone"></div>

            <label>Gender</label>

            <div class="radios">
                <label>
                    <input type="radio" name="gender" value="Male">
                    Male
                </label>

                <label>
                    <input type="radio" name="gender" value="Female">
                    Female
                </label>

                <label>
                    <input type="radio" name="gender" value="Other">
                    Other
                </label>
            </div>

            <div class="err" id="e-gender"></div>

            <label>City</label>
            <input type="text" id="city">
            <div class="err" id="e-city"></div>

            <label>State</label>
            <select id="state">
                <option value="">-- Select State --</option>
                ${options}
            </select>

            <div class="err" id="e-state"></div>

            <button id="submitBtn" onclick="submitRequest()">
                Submit
            </button>

        </div>
    `;
}


async function submitRequest() {

    const name = $("name").value.trim();
    const phone = $("phone").value.trim();
    const city = $("city").value.trim();
    const state = $("state").value;

    const genderElement =
        document.querySelector('input[name="gender"]:checked');

    let valid = true;

    function check(key, condition, message) {
        showError("e-" + key, condition ? message : "");
        if (condition) valid = false;
    }

    check("name", !name, "Name is required");

    check(
        "phone", !/^\d{10}$/.test(phone),
        "Enter a valid 10 digit phone number"
    );

    check("gender", !genderElement, "Please select gender");

    check("city", !city, "City is required");

    check("state", !state, "Please select a state");

    if (!valid) return;

    const button = $("submitBtn");

    button.disabled = true;
    button.textContent = "Submitting...";

    try {

        const result = await apiRequest("/applications", {
            method: "POST",

            body: JSON.stringify({
                name,
                phone,
                gender: genderElement.value,
                city,
                state
            })
        });

        showOutput(
            'Application submitted successfully!' +
            '<br><b>Application ID:</b> ' +
            escapeHTML(result.applicationId) +
            '<br><b>Status:</b> ' +
            escapeHTML(result.status),
            "ok"
        );

        $("name").value = "";
        $("phone").value = "";
        $("city").value = "";
        $("state").value = "";

        genderElement.checked = false;

    } catch (error) {

        showOutput(
            escapeHTML(error.message),
            "bad"
        );

    } finally {

        button.disabled = false;
        button.textContent = "Submit";
    }
}


// ---------- 7. TRACK APPLICATION PAGE ----------

function trackPage() {

    return `
        <div class="card">

            <h1>Track Application</h1>

            <label>Application ID</label>

            <input type="text" id="appid"
                placeholder="Enter your Application ID">

            <div class="err" id="e-appid"></div>

            <button id="trackBtn" onclick="trackApp()">
                Track
            </button>

            <div id="out"></div>

        </div>
    `;
}


async function trackApp() {
    const applicationId = $("appid").value.trim();

    if (!applicationId) {
        showError("e-appid", "Application ID is required");
        return;
    }

    const button = $("trackBtn");
    button.disabled = true;
    button.textContent = "Searching...";

    try {
        const url = "https://credvault-backend-8yoy.onrender.com/api/applications/track/" +
            encodeURIComponent(applicationId);

        console.log("Application ID:", JSON.stringify(applicationId));
        console.log("Track API URL:", url);

        const response = await fetch(url);
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Application not found");
        }

        $("out").innerHTML = `
            <div class="msg ok">
                <b>Application ID:</b> ${escapeHTML(result.applicationId)}<br>
                <b>Name:</b> ${escapeHTML(result.name)}<br>
                <b>Status:</b> ${escapeHTML(result.status)}<br>
                <b>Submission Date:</b> ${formatDate(result.submittedAt)}
            </div>
        `;

    } catch (error) {
        showOutput(escapeHTML(error.message), "bad");
    } finally {
        button.disabled = false;
        button.textContent = "Track";
    }
}

// ---------- 8. VERIFY CERTIFICATE PAGE ----------

function verifyPage() {

    return `
        <div class="card">

            <h1>Verify Certificate</h1>

            <label>Certificate ID</label>

            <input type="text" id="certid"
                placeholder="Enter your Certificate ID">

            <div class="err" id="e-certid"></div>

            <button id="verifyBtn" onclick="verifyCert()">
                Verify
            </button>

            <div id="out"></div>

        </div>
    `;
}


async function verifyCert() {

    const certificateId = $("certid").value.trim();

    if (!certificateId) {

        showError("e-certid", "Certificate ID is required");
        $("out").innerHTML = "";
        return;
    }

    showError("e-certid", "");

    const button = $("verifyBtn");

    button.disabled = true;
    button.textContent = "Verifying...";

    try {

        const result = await apiRequest(
            "/certificates/verify/" +
            encodeURIComponent(certificateId)
        );

        $("out").innerHTML = `
            <div class="msg ok">

                <b>Certificate ID:</b>
                ${escapeHTML(result.certificateId)}

                <br>

                <b>Name:</b>
                ${escapeHTML(result.name)}

                <br>

                <b>Phone:</b>
                ${escapeHTML(result.phone)}

                <br>

                <b>Issued On:</b>
                ${formatDate(result.issuedOn)}

                <br>

                <b>Status:</b>
                <span class="s-${escapeHTML(result.status)}">
                    ${escapeHTML(result.status)}
                </span>

            </div>
        `;

    } catch (error) {

        showOutput(
            escapeHTML(error.message),
            "bad"
        );

    } finally {

        button.disabled = false;
        button.textContent = "Verify";
    }
}


// ---------- 9. ADMIN LOGIN PAGE ----------

function loginPage() {

    return `
        <div class="card">

            <h1>Admin Login</h1>

            <label>Username</label>
            <input type="text" id="user">

            <label>Password</label>
            <input type="password" id="pass">

            <div class="err" id="e-login"></div>

            <button id="loginBtn" onclick="login()">
                Login
            </button>

        </div>
    `;
}


async function login() {

    const username = $("user").value.trim();
    const password = $("pass").value;

    if (!username || !password) {

        showError(
            "e-login",
            "Username and password are required"
        );

        return;
    }

    const button = $("loginBtn");

    button.disabled = true;
    button.textContent = "Logging in...";

    try {

        const result = await apiRequest("/admin/login", {

            method: "POST",

            body: JSON.stringify({
                username,
                password
            })

        });

        sessionStorage.setItem(
            "adminToken",
            result.token
        );

        isAdmin = true;

        go("admin-applications");

    } catch (error) {

        showError("e-login", error.message);

    } finally {

        button.disabled = false;
        button.textContent = "Login";
    }
}


// ---------- 10. ADMIN APPLICATIONS PAGE ----------

async function applicationsPage() {

    try {

        const result = await apiRequest("/admin/applications");

        applications = result.applications || [];

        let rows = applications.map(function(application) {

            const done = application.status !== "Pending";

            return `
                <tr>

                    <td>${escapeHTML(application.applicationId)}</td>
                    <td>${escapeHTML(application.name)}</td>
                    <td>${escapeHTML(application.phone)}</td>
                    <td>${escapeHTML(application.gender)}</td>
                    <td>${escapeHTML(application.city)}</td>
                    <td>${escapeHTML(application.state)}</td>

                    <td class="s-${escapeHTML(application.status)}">
                        ${escapeHTML(application.status)}
                    </td>

                    <td>

                        <button class="sm green"
                            ${done ? "disabled" : ""}
                            onclick="issue('${escapeHTML(application.applicationId)}')">
                            Approve
                        </button>

                        <button class="sm red"
                            ${done ? "disabled" : ""}
                            onclick="reject('${escapeHTML(application.applicationId)}')">
                            Reject
                        </button>

                    </td>

                </tr>
            `;

        }).join("");

        if (!rows) {
            rows = '<tr><td colspan="8">No applications found</td></tr>';
        }

        return `
            <h1>Applications</h1>

            <div class="card wide">

                <table>

                    <tr>
                        <th>Application ID</th>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Gender</th>
                        <th>City</th>
                        <th>State</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>

                    ${rows}

                </table>

            </div>
        `;

    } catch (error) {

        return `
            <div class="card">
                <h1>Applications</h1>
                <div class="msg bad">
                    ${escapeHTML(error.message)}
                </div>
            </div>
        `;
    }
}


// ---------- 11. APPROVE APPLICATION ----------

async function issue(applicationId) {

    if (!confirm("Are you sure you want to approve this application?")) {
        return;
    }

    try {

        const result = await apiRequest(
            "/admin/applications/" +
            encodeURIComponent(applicationId) +
            "/approve", {
                method: "PATCH"
            }
        );

        alert(
            "Application approved successfully!\nCertificate ID: " +
            result.certificateId
        );

        render();

    } catch (error) {

        alert(error.message);
    }
}


// ---------- 12. REJECT APPLICATION ----------

async function reject(applicationId) {

    if (!confirm("Are you sure you want to reject this application?")) {
        return;
    }

    try {

        await apiRequest(
            "/admin/applications/" +
            encodeURIComponent(applicationId) +
            "/reject", {
                method: "PATCH",
                body: JSON.stringify({})
            }
        );

        alert("Application rejected successfully!");

        render();

    } catch (error) {

        alert(error.message);
    }
}


// ---------- 13. ADMIN CERTIFICATES PAGE ----------

async function certificatesPage() {

    try {

        const result = await apiRequest("/admin/certificates");

        certificates = result.certificates || [];

        let rows = certificates.map(function(certificate) {

            const application = applications.find(function(item) {
                return item.applicationId === certificate.applicationId;
            });

            return `
                <tr>

                    <td>${escapeHTML(certificate.certificateId)}</td>

                    <td>${escapeHTML(application?.name || "-")}</td>

                    <td>${escapeHTML(application?.phone || "-")}</td>

                    <td>${escapeHTML(application?.city || "-")}</td>

                    <td>${escapeHTML(application?.state || "-")}</td>

                    <td>${formatDate(certificate.issuedOn)}</td>

                    <td class="s-${escapeHTML(certificate.status)}">
                        ${escapeHTML(certificate.status)}
                    </td>

                    <td>

                        <button class="sm red"
                            ${certificate.status === "Revoked" ? "disabled" : ""}
                            onclick="revoke('${escapeHTML(certificate.certificateId)}')">

                            Revoke

                        </button>

                    </td>

                </tr>
            `;

        }).join("");

        if (!rows) {
            rows = '<tr><td colspan="8">No certificates found</td></tr>';
        }

        return `
            <h1>Certificates</h1>

            <div class="card wide">

                <table>

                    <tr>
                        <th>Certificate ID</th>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>City</th>
                        <th>State</th>
                        <th>Issued On</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>

                    ${rows}

                </table>

            </div>
        `;

    } catch (error) {

        return `
            <div class="card">
                <h1>Certificates</h1>
                <div class="msg bad">
                    ${escapeHTML(error.message)}
                </div>
            </div>
        `;
    }
}


// ---------- 14. REVOKE CERTIFICATE ----------

async function revoke(certificateId) {

    if (!confirm("Are you sure you want to revoke this certificate?")) {
        return;
    }

    try {

        await apiRequest(
            "/admin/certificates/" +
            encodeURIComponent(certificateId) +
            "/revoke", {
                method: "GET"
            }
        );

        alert("Certificate revoked successfully!");

        render();

    } catch (error) {

        alert(error.message);
    }
}


// ---------- 15. ROUTER ----------

var pages = {
    "home": homePage,
    "request": requestPage,
    "track": trackPage,
    "verify": verifyPage,
    "admin-login": loginPage,
    "admin-applications": applicationsPage,
    "admin-certificates": certificatesPage
};


function go(name) {
    location.hash = name;
}


async function render() {

    let name = location.hash.slice(1) || "home";

    if (!pages[name]) {
        name = "home";
    }

    isAdmin = !!sessionStorage.getItem("adminToken");

    if (
        name.indexOf("admin-") === 0 &&
        name !== "admin-login" &&
        !isAdmin
    ) {
        name = "admin-login";
    }

    if (name === "admin-login" && isAdmin) {
        name = "admin-applications";
    }

    $("app").innerHTML = '<div class="card">Loading...</div>';

    let html = await pages[name]();

    if (isAdmin && name.indexOf("admin-") === 0) {

        html =
            '<p>' +
            '<a href="#admin-applications">Applications</a> | ' +
            '<a href="#admin-certificates">Certificates</a>' +
            '</p>' +
            html;
    }

    $("app").innerHTML = html;

    $("logout").style.display = isAdmin ? "inline" : "none";
}


// ---------- 16. LOGOUT ----------

$("logout").onclick = function(event) {

    event.preventDefault();

    sessionStorage.removeItem("adminToken");

    isAdmin = false;

    go("admin-login");
};


// ---------- 17. START APPLICATION ----------

window.addEventListener("hashchange", render);

render();