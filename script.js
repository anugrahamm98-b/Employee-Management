
/* =====================================================
   EMPLOYEE MANAGEMENT SYSTEM
   Complete frontend JavaScript
   ===================================================== */

/* ---------- DEFAULT DATA ---------- */

const defaultEmployees = [
    {
        id: "EMP101",
        name: "Anu",
        email: "anu@example.com",
        department: "IT",
        designation: "Software Developer",
        username: "anu"
    },
    {
        id: "EMP102",
        name: "Rahul",
        email: "rahul@example.com",
        department: "HR",
        designation: "HR Executive",
        username: "rahul"
    },
    {
        id: "EMP103",
        name: "Meera",
        email: "meera@example.com",
        department: "Finance",
        designation: "Accountant",
        username: "meera"
    }
];


const defaultDepartments = [
    { id: "D001", name: "IT", head: "Anu", location: "Block A" },
    { id: "D002", name: "HR", head: "Rahul", location: "Block B" },
    { id: "D003", name: "Finance", head: "Meera", location: "Block C" },
    { id: "D004", name: "Marketing", head: "Not Assigned", location: "Block D" },
    { id: "D005", name: "Sales", head: "Not Assigned", location: "Block E" },
    { id: "D006", name: "Operations", head: "Not Assigned", location: "Block F" },
    { id: "D007", name: "Customer Support", head: "Not Assigned", location: "Block G" },
    { id: "D008", name: "Research and Development", head: "Not Assigned", location: "Block H" },
    { id: "D009", name: "Legal", head: "Not Assigned", location: "Block I" },
    { id: "D010", name: "Administration", head: "Not Assigned", location: "Block J" },
    { id: "D011", name: "Engineering", head: "Not Assigned", location: "Block K" },
    { id: "D012", name: "Quality Assurance", head: "Not Assigned", location: "Block L" },
    { id: "D013", name: "Data Analytics", head: "Not Assigned", location: "Block M" },
    { id: "D014", name: "Cybersecurity", head: "Not Assigned", location: "Block N" },
    { id: "D015", name: "Human Resources", head: "Not Assigned", location: "Block O" },
    { id: "D016", name: "Procurement", head: "Not Assigned", location: "Block P" },
    { id: "D017", name: "Logistics", head: "Not Assigned", location: "Block Q" },
    { id: "D018", name: "Training and Development", head: "Not Assigned", location: "Block R" },
    { id: "D019", name: "Product Management", head: "Not Assigned", location: "Block S" },
    { id: "D020", name: "Design", head: "Not Assigned", location: "Block T" }
];


const defaultAttendance = [
    { id: "EMP101", name: "Anu", date: "2026-10-01", status: "Present" },
    { id: "EMP102", name: "Rahul", date: "2026-10-01", status: "Present" },
    { id: "EMP103", name: "Meera", date: "2026-10-01", status: "Absent" }
];

/* ---------- GENERAL HELPERS ---------- */

function getStoredArray(key, fallback = []) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return Array.isArray(value) ? value : fallback;
    } catch {
        return fallback;
    }
}

function saveArray(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function getFieldValue(form, names) {
    for (const name of names) {
        const field = form?.elements?.namedItem(name);
        if (field && typeof field.value === "string") {
            return field.value.trim();
        }

        const element = document.getElementById(name);
        if (element && typeof element.value === "string") {
            return element.value.trim();
        }
    }
    return "";
}


function getEmployees() {
    let employees = getStoredArray("adminEmployees", defaultEmployees);

    // Initialize the default employee records if needed.
    if (!localStorage.getItem("adminEmployees")) {
        employees = [...defaultEmployees];
    }

    // Add sample employees only once.
    if (localStorage.getItem("sampleEmployeesAdded") !== "true") {
        const firstNames = [
            "Aarav", "Priya", "Arjun", "Diya", "Rahul",
            "Sneha", "Rohan", "Ananya", "Vikram", "Meera",
            "Kiran", "Neha", "Aditya", "Pooja", "Nikhil",
            "Kavya", "Sanjay", "Isha", "Varun", "Divya"
        ];

        const lastNames = [
            "Sharma", "Nair", "Reddy", "Patel", "Menon",
            "Rao", "Kumar", "Das", "Iyer", "Shetty"
        ];

        const departments = defaultDepartments.map(d => d.name);

        const designations = [
            "Software Developer", "HR Executive", "Accountant",
            "Project Manager", "Business Analyst",
            "System Administrator", "Data Analyst",
            "Marketing Executive", "Sales Executive",
            "Customer Support Executive", "QA Engineer",
            "UI/UX Designer", "Operations Executive",
            "Network Engineer", "Recruitment Specialist"
        ];

        const existingIds = new Set(
            employees.map(e => String(e.id))
        );

        for (let i = 1; i <= 150; i++) {
            const id = "EMP" + String(200 + i);

            if (existingIds.has(id)) continue;

            const firstName = firstNames[(i - 1) % firstNames.length];
            const lastName = lastNames[Math.floor((i - 1) / firstNames.length) % lastNames.length];
            const name = firstName + " " + lastName;
            const username = "sample" + i;

            employees.push({
                id: id,
                name: name,
                username: username,
                email: username + "@example.com",
                department: departments[(i - 1) % departments.length],
                designation: designations[(i - 1) % designations.length]
            });
        }

        saveArray("adminEmployees", employees);
        localStorage.setItem("sampleEmployeesAdded", "true");
    }

    return employees;
}


function getRegisteredUsers() {
    let users = getStoredArray("registeredUsers", []);

    // Migrate an older registration saved by the previous version.
    const oldUser = localStorage.getItem("registeredUser");

    if (oldUser) {
        try {
            const parsed = JSON.parse(oldUser);

            if (parsed && typeof parsed === "object") {
                const exists = users.some(user =>
                    (user.username || "").toLowerCase() ===
                    (parsed.username || parsed.email || "").toLowerCase()
                );

                if (!exists) {
                    users.push(parsed);
                }
            }
        } catch {
            // Ignore old data if it is not valid JSON.
        }
    }

    // Add a demo employee account if it does not already exist.
    if (!users.some(user => user.username === "anu")) {
        users.push({
            id: "EMP101",
            name: "Anu",
            username: "anu",
            email: "anu@example.com",
            password: "anu123",
            department: "IT",
            designation: "Software Developer"
        });
    }

    saveArray("registeredUsers", users);
    return users;
}


function getDepartments() {
    let departments = getStoredArray("departments", []);

    if (!localStorage.getItem("departments")) {
        departments = [...defaultDepartments];
        saveArray("departments", departments);
    } else {
        const existingNames = new Set(
            departments.map(d => d.name.toLowerCase())
        );

        defaultDepartments.forEach(department => {
            if (!existingNames.has(department.name.toLowerCase())) {
                departments.push(department);
            }
        });

        saveArray("departments", departments);
    }

    return departments;
}





function getAttendance() {
    let attendance = getStoredArray("attendanceRecords", []);
    const employees = getEmployees();

    const now = new Date();
    const today =
        now.getFullYear() + "-" +
        String(now.getMonth() + 1).padStart(2, "0") + "-" +
        String(now.getDate()).padStart(2, "0");

    // Add a record for employees who do not yet have
    // an attendance record for today.
    employees.forEach(employee => {
        const exists = attendance.some(record =>
            String(record.id) === String(employee.id) &&
            record.date === today
        );

        if (!exists) {
            attendance.push({
                id: employee.id,
                name: employee.name,
                department: employee.department || "Not Assigned",
                date: today,
                checkIn: "",
                checkOut: "",
                status: "Not Marked"
            });
        }
    });

    // Keep existing attendance and add only missing records.
    saveArray("attendanceRecords", attendance);

    return attendance;
}


function showMessage(message) {
    alert(message);
}

/* ---------- EMPLOYEE REGISTRATION ---------- */



function employeeRegister(event) {
    event.preventDefault();

    const form = event.currentTarget;

    const name = getFieldValue(form, ["name", "fullName", "employeeName"]);
    const username = getFieldValue(form, ["username", "userName"]);
    const email = getFieldValue(form, ["email", "employeeEmail"]).toLowerCase();
    const phone = getFieldValue(form, ["phone", "employeePhone"]);
    const password = getFieldValue(form, ["password", "registerPassword"]);
    const confirmPassword = getFieldValue(form, ["confirmPassword"]);
    const department = getFieldValue(form, ["department", "employeeDepartment"]) || "Not Assigned";

    if (!name || !email || !password) {
        showMessage("Please enter your name, email and password.");
        return;
    }

    if (password !== confirmPassword) {
        showMessage("Password and Confirm Password do not match.");
        return;
    }

    if (password.length < 6) {
        showMessage("Password must contain at least 6 characters.");
        return;
    }

    const finalUsername = (username || email).toLowerCase();

    const users = getRegisteredUsers();
    const employees = getEmployees();


    // Check whether Admin has already added this employee.
    const adminEmployee = employees.find(employee =>
        (employee.email || "").toLowerCase() === email
    );

    if (adminEmployee) {

        // Find the login account created by Admin.
        let existingUser = users.find(user =>
            String(user.id) === String(adminEmployee.id)
        );

        if (!existingUser) {
            existingUser = users.find(user =>
                (user.email || "").toLowerCase() === email
            );
        }

        // Do not allow another account to use this username.
        const usernameTaken = users.some(user =>
            user !== existingUser &&
            (user.username || "").toLowerCase() === finalUsername
        );

        if (usernameTaken) {
            showMessage("This username is already in use. Please choose another.");
            return;
        }

        if (existingUser && existingUser.password) {
            showMessage("This employee account is already activated. Please log in.");
            return;
        }

        // Activate the account created by Admin.
        const activatedUser = {
            ...adminEmployee,
            ...(existingUser || {}),
            id: adminEmployee.id,
            name: adminEmployee.name,
            email: adminEmployee.email,
            username: finalUsername,
            phone: phone || adminEmployee.phone || "",
            department: adminEmployee.department,
            designation: adminEmployee.designation,
            password: password
        };

        if (existingUser) {
            const index = users.indexOf(existingUser);
            users[index] = activatedUser;
        } else {
            users.push(activatedUser);
        }

        // Update the Admin employee record with the login username.
        const employeeIndex = employees.findIndex(employee =>
            String(employee.id) === String(adminEmployee.id)
        );

        employees[employeeIndex] = {
            ...employees[employeeIndex],
            username: finalUsername
        };

        saveArray("registeredUsers", users);
        saveArray("adminEmployees", employees);

        showMessage("Account activated successfully! You can now log in.");

        window.location.href = "login.html";
        return;
    }

    // Normal registration for employees not added by Admin.
    const alreadyExists = users.some(user =>
        (user.username || "").toLowerCase() === finalUsername ||
        (user.email || "").toLowerCase() === email
    );

    if (alreadyExists) {
        showMessage("This username or email is already registered.");
        return;
    }

    const employeeId = "EMP" + String(Date.now()).slice(-6);

    const newUser = {
        id: employeeId,
        name,
        username: finalUsername,
        email,
        phone,
        password,
        department,
        designation: "Employee"
    };

    users.push(newUser);

    employees.push({
        ...newUser
    });

    saveArray("registeredUsers", users);
    saveArray("adminEmployees", employees);

    showMessage("Registration successful. Please log in.");

    window.location.href = "login.html";
}

// Alternative function names for registration forms.
function registerEmployee(event) {
    employeeRegister(event);
}

function registerUser(event) {
    employeeRegister(event);
}


function setLeaveDateLimits() {
    const fromInput = document.getElementById("fromDate");
    const toInput = document.getElementById("toDate");

    if (!fromInput || !toInput) return;

    function getToday() {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    function updateLimits() {
        const today = getToday();

        fromInput.min = today;
        toInput.min = fromInput.value && fromInput.value > today
            ? fromInput.value
            : today;

        if (toInput.value && toInput.value < toInput.min) {
            toInput.value = "";
        }
    }

    fromInput.addEventListener("change", updateLimits);
    updateLimits();
}

/* ---------- EMPLOYEE LOGIN ---------- */

function employeeLogin(event) {
    event.preventDefault();

    const form = event.currentTarget;

    // Find the entered username or email.
    const loginFields = Array.from(
        form.querySelectorAll('input')
    );

    const usernameField = loginFields.find(input =>
        input.value.trim() &&
        input.type !== "password" &&
        input.type !== "hidden"
    );

    const passwordField = loginFields.find(input =>
        input.type === "password"
    );

    const username = usernameField
        ? usernameField.value.trim().toLowerCase()
        : "";

    const password = passwordField
        ? passwordField.value.trim()
        : "";

    if (!username || !password) {
        alert("Please enter your email and password.");
        return;
    }

    const users = getRegisteredUsers();

    const user = users.find(item =>
        (
            String(item.username || "").trim().toLowerCase() === username ||
            String(item.email || "").trim().toLowerCase() === username
        ) &&
        String(item.password || "").trim() === password
    );

    if (!user) {
        alert("Login failed. Please check your registered email and password.");
        return;
    }

    localStorage.removeItem("adminLoggedIn");

    localStorage.setItem(
        "loggedInUser",
        user.username || user.email
    );

    localStorage.setItem(
        "loggedInUsername",
        user.username || user.email
    );

    localStorage.setItem(
        "currentEmployee",
        JSON.stringify(user)
    );

    window.location.href = "employee.html";
}


/* ---------- ADMIN LOGIN ---------- */

function adminLogin(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const username = getFieldValue(form, ["username", "adminUsername", "userName"]);
    const password = getFieldValue(form, ["password", "adminPassword"]);

    // Demo credentials
    if (username === "admin" && password === "admin123") {
        localStorage.removeItem("loggedInUser");
        localStorage.removeItem("loggedInUsername");
        localStorage.removeItem("currentEmployee");

        localStorage.setItem("adminLoggedIn", "true");

        window.location.href = "admin.html";
    } else {
        showMessage("Invalid admin username or password.");
    }
}

/* ---------- LOGOUT ---------- */

function logout() {
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("loggedInUsername");
    localStorage.removeItem("currentEmployee");

    window.location.href = "index.html";
}

function adminLogout() {
    localStorage.removeItem("adminLoggedIn");
    window.location.href = "admin-login.html";
}

/* ---------- ACCESS CONTROL ---------- */

function checkAdminAccess() {
    if (localStorage.getItem("adminLoggedIn") !== "true") {
        window.location.replace("admin-login.html");
        return false;
    }

    return true;
}

function checkEmployeeAccess() {
    // Admin pages are checked separately.
    const page = window.location.pathname.split("/").pop();

    if (page === "admin.html" || page === "admin-login.html") {
        return checkAdminAccessIfNeeded();
    }

    if (localStorage.getItem("adminLoggedIn") === "true") {
        return true;
    }

    if (!localStorage.getItem("loggedInUser")) {
        window.location.replace("login.html");
        return false;
    }

    return true;
}

function checkAdminAccessIfNeeded() {
    const page = window.location.pathname.split("/").pop();

    if (page === "admin.html" &&
        localStorage.getItem("adminLoggedIn") !== "true") {
        window.location.replace("admin-login.html");
        return false;
    }

    return true;
}

/* ---------- CURRENT EMPLOYEE ---------- */

function getActiveEmployee() {
    const username = (
        localStorage.getItem("loggedInUsername") ||
        localStorage.getItem("loggedInUser") ||
        ""
    ).toLowerCase();

    if (!username) return null;

    let current = {};

    try {
        current = JSON.parse(
            localStorage.getItem("currentEmployee") || "{}"
        );
    } catch {
        current = {};
    }

    const users = getStoredArray("registeredUsers", []);
    const employees = getStoredArray("adminEmployees", []);

    const matches = item =>
        (item.username || "").toLowerCase() === username ||
        (item.email || "").toLowerCase() === username ||
        (current.id && String(item.id) === String(current.id));

    const user = users.find(matches) || {};
    const record = employees.find(matches) || {};

    // Latest saved account details take priority.
    const employee = {
        ...current,
        ...record,
        ...user
    };

    if (!employee.id || !employee.name) return null;

    // Keep all saved records synchronised.
    localStorage.setItem("currentEmployee", JSON.stringify(employee));

    return employee;
}

/* ---------- EMPLOYEE DASHBOARD ---------- */

function loadEmployeeDetails() {
    const employee = getActiveEmployee();

    if (!employee) {
        if (localStorage.getItem("adminLoggedIn") !== "true") {
            window.location.replace("login.html");
        }
        return;
    }

    const details = {
    employeeName: employee.name || "",
    employeeId: employee.id || "",
    employeeEmail: employee.email || "",
    employeeDepartment: employee.department || "Not Assigned",
    employeeDesignation: employee.designation || "Employee",

    dashboardEmployeeName: employee.name || "",
    dashboardEmployeeId: employee.id || "",
    dashboardEmployeeEmail: employee.email || "",
    dashboardDepartment: employee.department || "Not Assigned",

    profileName: employee.name || "",
    profileEmployeeId: employee.id || employee.employeeId || "",
    profileEmail: employee.email || "",
    profilePhone: employee.phone || employee.phoneNumber || "Not available",
    profileDepartment: employee.department || "Not Assigned",
    profileDesignation: employee.designation || "Employee",
    profileJoiningDate: employee.joiningDate || employee.joining_date || "Not recorded",
    profileStatus: employee.status || "Active"
};

    Object.entries(details).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    });

    document.querySelectorAll("[data-employee-name]").forEach(element => {
        element.textContent = employee.name || "";
    });
}

function loadProfileDetails() {
    loadEmployeeDetails();
}

/* ---------- EMPLOYEE LEAVE APPLICATION ---------- */


function applyLeave(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const leaveType = document.getElementById("leaveType");
    const fromDate = document.getElementById("fromDate");
    const toDate = document.getElementById("toDate");
    const reason = document.getElementById("reason");
    const message = document.getElementById("leaveMessage");

    // Check that the required HTML elements exist.
    if (!form || !leaveType || !fromDate || !toDate || !reason || !message) {
        alert("Leave form fields are missing. Please check leave.html.");
        return;
    }

    // Clear previous validation messages.
    ["leaveType", "fromDate", "toDate", "reason"].forEach(id => {
        const error = document.getElementById(id + "Error");
        if (error) error.textContent = "";

        const field = document.getElementById(id);
        if (field) field.removeAttribute("aria-invalid");
    });

    message.textContent = "";
    message.className = "";

    function showFieldError(field, text) {
        const error = document.getElementById(field.id + "Error");

        if (error) {
            error.textContent = text;
        } else {
            message.textContent = text;
            message.className = "error-message";
        }

        field.setAttribute("aria-invalid", "true");
        field.focus();
    }

    // Check login.
    const employee = getActiveEmployee();

    if (!employee) {
        message.textContent = "Please log in before applying for leave.";
        message.className = "error-message";
        return;
    }

    // Check leave type.
    if (!leaveType.value) {
        showFieldError(leaveType, "Please select a leave type.");
        return;
    }

    // Check start date.
    if (!fromDate.value) {
        showFieldError(fromDate, "Please select a start date.");
        return;
    }

    // Check end date.
    if (!toDate.value) {
        showFieldError(toDate, "Please select an end date.");
        return;
    }

    // Get today's local date.
    const now = new Date();
    const today =
        now.getFullYear() + "-" +
        String(now.getMonth() + 1).padStart(2, "0") + "-" +
        String(now.getDate()).padStart(2, "0");

    // Reject dates in the past.
    if (fromDate.value < today) {
        showFieldError(fromDate, "Start date cannot be in the past.");
        return;
    }

    if (toDate.value < today) {
        showFieldError(toDate, "End date cannot be in the past.");
        return;
    }

    // End date must be on or after start date.
    if (toDate.value < fromDate.value) {
        showFieldError(toDate, "End date cannot be before start date.");
        return;
    }

    // Check reason.
    if (!reason.value.trim()) {
        showFieldError(reason, "Please enter a reason for your leave.");
        return;
    }

    // Check any remaining HTML required-field constraints.
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    // Save the request.
    const requests = getStoredArray("leaveRequests", []);

    requests.push({
        employee: employee.name || "Employee",
        employeeId: employee.id || "",
        email: employee.email || "",
        department: employee.department || "Not Assigned",
        leaveType: leaveType.value,
        from: fromDate.value,
        to: toDate.value,
        reason: reason.value.trim(),
        status: "Pending",
        submittedAt: new Date().toISOString()
    });

    saveArray("leaveRequests", requests);

    message.textContent = "Leave request submitted successfully!";
    message.className = "success-message";

    form.reset();

    setLeaveDateLimits();
    loadMyLeaveHistory();
}



/* ---------- EMPLOYEE LEAVE HISTORY ---------- */

function loadMyLeaveHistory() {
    const tableBody =
        document.getElementById("myLeaveHistory") ||
        document.getElementById("leaveHistory") ||
        document.getElementById("leaveHistoryTable");

    if (!tableBody) return;

    const employee = getActiveEmployee();
    if (!employee) return;

    const requests = getStoredArray("leaveRequests", []);

    const myRequests = requests.filter(request =>
        request.employeeId && employee.id
            ? request.employeeId === employee.id
            : request.employee === employee.name
    );

    if (myRequests.length === 0) {
        tableBody.innerHTML =
            '<tr><td colspan="5">No leave applications found.</td></tr>';
        return;
    }

    tableBody.innerHTML = myRequests.map(request => `
        <tr>
            <td>${escapeHTML(request.leaveType)}</td>
            <td>${escapeHTML(request.from)}</td>
            <td>${escapeHTML(request.to)}</td>
            <td>${escapeHTML(request.reason)}</td>
            <td>${escapeHTML(request.status)}</td>
        </tr>
    `).join("");
}

/* ---------- ADMIN: EMPLOYEE MANAGEMENT ---------- */



function addAdminEmployee(event) {
    event.preventDefault();

    if (!checkAdminAccess()) return;

    const form = event.currentTarget;

    const name = getFieldValue(form, ["newEmployeeName", "employeeName", "name"]);
    const email = getFieldValue(form, ["newEmployeeEmail", "employeeEmail", "email"]);
    const department = getFieldValue(form, ["newEmployeeDepartment", "employeeDepartment", "department"]);
    const designation = getFieldValue(form, ["newEmployeeDesignation", "employeeDesignation", "designation"]);

    if (!name || !email || !department) {
        showMessage("Please enter employee name, email and department.");
        return;
    }

    const employees = getEmployees();

    if (employees.some(employee =>
        (employee.email || "").toLowerCase() === email.toLowerCase()
    )) {
        showMessage("An employee with this email already exists.");
        return;
    }

    const id = "EMP" + String(Date.now()).slice(-6);

    const newEmployee = {
        id,
        name,
        email,
        department,
        designation: designation || "Employee",
        username: email
    };

    employees.push(newEmployee);
    saveArray("adminEmployees", employees);

    const users = getRegisteredUsers();

    if (!users.some(user =>
        (user.email || "").toLowerCase() === email.toLowerCase()
    )) {
        users.push({
            ...newEmployee,
            password: ""
        });
        saveArray("registeredUsers", users);
    }

    form.reset();
    loadAdminEmployees();
    showMessage("Employee added successfully.");
}

function searchAdminEmployees() {
    const searchInput = document.getElementById("employeeSearch");
    const query = searchInput.value.toLowerCase().trim();
    const rows = document.querySelectorAll("#adminEmployeeTable tr");

    rows.forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(query)
            ? ""
            : "none";
    });
}



function deleteAdminEmployee(index) {
    if (!checkAdminAccess()) return;

    const employees = getEmployees();

    if (index < 0 || index >= employees.length) return;

    const employee = employees[index];

    if (!confirm(`Delete employee ${employee.name}?`)) return;

    employees.splice(index, 1);
    saveArray("adminEmployees", employees);

    loadAdminEmployees();
    showMessage("Employee deleted successfully.");
}


function ensureEmployeeQRTokens() {
    const employees = getEmployees();
    const usedTokens = new Set();
    let changed = false;

    employees.forEach(employee => {
        if (!employee.qrToken || usedTokens.has(employee.qrToken)) {
            let token;

            do {
                const bytes = new Uint8Array(24);
                crypto.getRandomValues(bytes);

                token = Array.from(bytes)
                    .map(value => value.toString(16).padStart(2, "0"))
                    .join("");
            } while (usedTokens.has(token));

            employee.qrToken = token;
            changed = true;
        }

        usedTokens.add(employee.qrToken);
    });

    if (changed) {
        saveArray("adminEmployees", employees);
    }

    return employees;
}



function loadAdminEmployees() {
    const tableBody = document.getElementById("adminEmployeeTable");

    if (!tableBody) return;

    const employees = ensureEmployeeQRTokens();

    if (employees.length === 0) {
        tableBody.innerHTML =
            '<tr><td colspan="7">No employees found.</td></tr>';
        return;
    }

    tableBody.innerHTML = employees.map((employee, index) => `
        <tr>
            <td>${escapeHTML(employee.id || "N/A")}</td>
            <td>${escapeHTML(employee.name || "N/A")}</td>
            <td>${escapeHTML(employee.email || "N/A")}</td>
            <td>${escapeHTML(employee.department || "Not Assigned")}</td>
            <td>${escapeHTML(employee.designation || "Employee")}</td>
            <td>Active</td>
            <td>
                <button type="button"
                    onclick="generateEmployeeQR('${escapeHTML(employee.id)}')">
                    Generate ID QR
                </button>

                <button type="button"
                    onclick="deleteAdminEmployee(${index})">
                    Delete
                </button>
            </td>
        </tr>
    `).join("");

    const employeeCount = document.getElementById("employeeCount");

    if (employeeCount) {
        employeeCount.textContent = employees.length;
    }
}

/* ---------- ADMIN: DEPARTMENTS ---------- */

function loadDepartments() {
    const tableBody =
        document.getElementById("departmentTableBody") ||
        document.getElementById("adminDepartmentTable");

    if (!tableBody) return;

    const departments = getDepartments();

    tableBody.innerHTML = departments.length
        ? departments.map((department, index) => `
            <tr>
                <td>${escapeHTML(department.id)}</td>
                <td>${escapeHTML(department.name)}</td>
                <td>${escapeHTML(department.head)}</td>
                <td>${escapeHTML(department.location)}</td>
               <td>
                   <button type="button"
                       onclick="editDepartment(${index})"
                       style="background-color: #e67e22;">
                     Edit
                   </button>

                   <button type="button"
                        onclick="deleteDepartment(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `).join("")
        : '<tr><td colspan="5">No departments found.</td></tr>';
}

function addDepartment(event) {
    event.preventDefault();

    if (!checkAdminAccess()) return;

    const form = event.currentTarget;
    const name = getFieldValue(form, ["departmentName", "newDepartmentName", "name"]);
    const head = getFieldValue(form, ["departmentHead", "head"]) || "Not Assigned";
    const location = getFieldValue(form, ["departmentLocation", "location"]) || "Not Assigned";

    if (!name) {
        showMessage("Please enter a department name.");
        return;
    }

    const departments = getDepartments();

    if (departments.some(department =>
        department.name.toLowerCase() === name.toLowerCase()
    )) {
        showMessage("This department already exists.");
        return;
    }

    departments.push({
        id: "D" + String(Date.now()).slice(-5),
        name,
        head,
        location
    });

    saveArray("departments", departments);
    form.reset();
    loadDepartments();

    showMessage("Department added successfully.");
}

function deleteDepartment(index) {
    if (!checkAdminAccess()) return;

    const departments = getDepartments();
    if (index < 0 || index >= departments.length) return;

    if (!confirm(`Delete department ${departments[index].name}?`)) return;

    departments.splice(index, 1);
    saveArray("departments", departments);
    loadDepartments();

    showMessage("Department deleted successfully.");
}


function editDepartment(index) {
    if (!checkAdminAccess()) return;

    const departments = getDepartments();

    if (index < 0 || index >= departments.length) return;

    const department = departments[index];

    // Get employees belonging to this department
    const employees = getEmployees().filter(employee =>
        (employee.department || "").trim().toLowerCase() ===
        department.name.trim().toLowerCase()
    );

    const name = prompt(
        "Enter department name:",
        department.name
    );

    if (name === null || !name.trim()) return;

    // Display employees who can be assigned as department manager
    let manager = null;

    if (employees.length > 0) {
        const employeeOptions = employees.map(employee =>
            `${employee.id} - ${employee.name}`
        ).join("\n");

        const managerChoice = prompt(
            "Select a Department Manager.\n\n" +
            "Enter the Employee ID from this list:\n\n" +
            employeeOptions +
            "\n\nEnter Employee ID:"
        );

        if (managerChoice === null) return;

        const selectedId = managerChoice.trim();

        manager = employees.find(employee =>
            String(employee.id).toLowerCase() ===
            selectedId.toLowerCase()
        );

        if (!manager) {
            alert("Invalid Employee ID. Please try again.");
            return;
        }
    } else {
        alert(
            "No employees are currently assigned to this department. " +
            "Assign employees to the department first."
        );
        return;
    }

    const location = prompt(
        "Enter department location:",
        department.location || ""
    );

    if (location === null) return;

    const duplicate = departments.some((item, i) =>
        i !== index &&
        item.name.toLowerCase() === name.trim().toLowerCase()
    );

    if (duplicate) {
        alert("This department already exists.");
        return;
    }

    // Save the updated department and manager
    departments[index] = {
        ...department,
        name: name.trim(),
        head: manager.name,
        managerId: manager.id,
        location: location.trim() || "Not Assigned"
    };

    saveArray("departments", departments);

    loadDepartments();

    alert(
        "Department updated successfully!\n" +
        "Manager: " + manager.name
    );
}


/* ---------- ATTENDANCE ---------- */


function loadAttendance() {
    const tableBody = document.getElementById("adminAttendanceTable");
    if (!tableBody) return;

    const employees = getEmployees();
    const records = getAttendance();
    const leaveRequests = getStoredArray("leaveRequests", []);

    const now = new Date();
    const today = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0")
    ].join("-");

    // Display every employee, even if attendance has not been marked.
    tableBody.innerHTML = employees.map(employee => {
        const employeeRecords = records
            .filter(record => String(record.id) === String(employee.id))
            .sort((a, b) =>
                String(b.date || "").localeCompare(String(a.date || ""))
            );

        const record = employeeRecords.find(item => item.date === today)
            || employeeRecords[0];

        const approvedLeave = leaveRequests.find(request =>
            String(request.employeeId || "") === String(employee.id) &&
            request.status === "Approved" &&
            request.from && request.to &&
            today >= request.from && today <= request.to
        );

        const status = approvedLeave
            ? "On Leave"
            : record?.status || "Not Marked";

        const date = record?.date || today;
        const checkIn = record?.checkIn || "--";
        const checkOut = record?.checkOut || "--";

        return `
            <tr>
                <td>${escapeHTML(employee.id)}</td>
                <td>${escapeHTML(employee.name)}</td>
                <td>${escapeHTML(employee.department || "Not Assigned")}</td>
                <td>${escapeHTML(date)}</td>
                <td>${escapeHTML(checkIn)}</td>
                <td>${escapeHTML(checkOut)}</td>
                <td>${escapeHTML(status)}</td>
                <td>
                    ${
                        status === "On Leave"
                        ? "Leave"
                        : `
                            <button type="button"
                                onclick="changeAttendanceById('${escapeHTML(employee.id)}', 'Present')">
                                Present
                            </button>
                            <button type="button"
                                onclick="changeAttendanceById('${escapeHTML(employee.id)}', 'Absent')">
                                Absent
                            </button>
                            <button type="button"
                                onclick="recordCheckOut('${escapeHTML(employee.id)}')">
                                Check Out
                            </button>
                        `
                    }
                </td>
            </tr>
        `;
    }).join("");

    searchAdminAttendance();
}


function changeAttendance(index, status) {
    if (!checkAdminAccess()) return;

    const attendance = getAttendance();

    if (index < 0 || index >= attendance.length) return;

    attendance[index].status = status;
    saveArray("attendanceRecords", attendance);
    loadAttendance();

    showMessage("Attendance updated successfully.");
}


function changeAttendanceById(employeeId, status) {
    if (!checkAdminAccess()) return;

    const employees = getEmployees();
    const employee = employees.find(item =>
        String(item.id) === String(employeeId)
    );

    if (!employee) return;

    const now = new Date();
    const today = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0")
    ].join("-");

    const time = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });

    const records = getAttendance();

    let record = records.find(item =>
        String(item.id) === String(employeeId) &&
        item.date === today
    );

    if (!record) {
        record = {
            id: employee.id,
            name: employee.name,
            date: today,
            checkIn: "",
            checkOut: "",
            status: "Not Marked"
        };
        records.push(record);
    }

    record.name = employee.name;
    record.department = employee.department || "Not Assigned";
    record.status = status;

    if (status === "Present" && !record.checkIn) {
        record.checkIn = time;
    }

    saveArray("attendanceRecords", records);
    loadAttendance();
}

function recordCheckOut(employeeId) {
    if (!checkAdminAccess()) return;

    const now = new Date();
    const today = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0")
    ].join("-");

    const records = getAttendance();
    const record = records.find(item =>
        String(item.id) === String(employeeId) &&
        item.date === today
    );

    if (!record || record.status !== "Present" || !record.checkIn) {
        alert("Mark the employee Present first, so check-in is recorded.");
        return;
    }

    record.checkOut = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });

    saveArray("attendanceRecords", records);
    loadAttendance();
}

function searchAdminAttendance() {
    const searchInput = document.getElementById("attendanceSearch");
    const query = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    document.querySelectorAll("#adminAttendanceTable tr").forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(query)
            ? ""
            : "none";
    });
}


function markMyAttendance(status = "Present") {
    const employee = getActiveEmployee();

    if (!employee || !employee.id) {
        showMessage("Employee details not found. Please log in again.");
        return;
    }

    const today = new Date();
    const date =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    const attendance = getAttendance();

    // Match by employee ID and today's date.
    const existing = attendance.find(record =>
        String(record.id || "").trim() === String(employee.id).trim() &&
        record.date === date
    );

    if (existing) {
        existing.name = employee.name || existing.name;
        existing.status = status;
    } else {
        attendance.push({
            id: employee.id,
            name: employee.name || "Employee",
            date: date,
            status: status
        });
    }

    saveArray("attendanceRecords", attendance);

    showMessage("Attendance recorded successfully!");
    loadEmployeeAttendanceSummary();
}


/* ---------- ADMIN: LEAVE REQUESTS ---------- */

function loadAdminLeaveRequests() {
    const tableBody =
        document.getElementById("adminLeaveRequests") ||
        document.getElementById("leaveRequestsTableBody");

    const countElement = document.getElementById("leaveRequestCount");

    const requests = getStoredArray("leaveRequests", []);
    const employees = getEmployees();
    const users = getRegisteredUsers();

    if (countElement) {
        countElement.textContent = requests.filter(
            request => request.status === "Pending"
        ).length;
    }

    if (!tableBody) return;

    if (requests.length === 0) {
        tableBody.innerHTML =
            '<tr><td colspan="10">No leave requests found.</td></tr>';
        return;
    }

    tableBody.innerHTML = requests.map((request, index) => {

        // Find the employee using ID, email or name.
        const employeeId = String(
            request.employeeId || request.id || ""
        ).trim().toLowerCase();

        const email = String(request.email || "")
            .trim().toLowerCase();

        const name = String(request.employee || "")
            .trim().toLowerCase();

        let employee = null;

        if (employeeId) {
            employee =
                employees.find(item =>
                    String(item.id || "").trim().toLowerCase() === employeeId
                ) ||
                users.find(item =>
                    String(item.id || "").trim().toLowerCase() === employeeId
                );
        }

        if (!employee && email) {
            employee =
                employees.find(item =>
                    String(item.email || "").trim().toLowerCase() === email
                ) ||
                users.find(item =>
                    String(item.email || "").trim().toLowerCase() === email
                );
        }

        if (!employee && name) {
            employee =
                employees.find(item =>
                    String(item.name || "").trim().toLowerCase() === name
                ) ||
                users.find(item =>
                    String(item.name || "").trim().toLowerCase() === name
                );
        }

        const displayName =
            request.employee || employee?.name || "Unknown";

        const displayId =
            request.employeeId || employee?.id || "Not Available";

        const displayEmail =
            request.email || employee?.email || "Not Available";

        const displayDepartment =
            request.department ||
            employee?.department ||
            "Not Assigned";

        return `
            <tr>
                <td>${escapeHTML(displayName)}</td>
                <td>${escapeHTML(displayId)}</td>
                <td>${escapeHTML(displayEmail)}</td>
                <td>${escapeHTML(displayDepartment)}</td>
                <td>${escapeHTML(request.leaveType || "Not Specified")}</td>
                <td>${escapeHTML(request.from || "Not Provided")}</td>
                <td>${escapeHTML(request.to || "Not Provided")}</td>
                <td>${escapeHTML(request.reason || "No reason provided")}</td>
                <td>${escapeHTML(request.status || "Pending")}</td>
                <td>
                    ${request.status === "Pending" ? `
                        <button type="button"
                            onclick="updateLeaveStatus(${index}, 'Approved')">
                            Approve
                        </button>

                        <button type="button"
                            onclick="updateLeaveStatus(${index}, 'Rejected')">
                            Reject
                        </button>
                    ` : "Completed"}

                    <button type="button"
                        onclick="deleteLeaveRequest(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    }).join("");
}


// DELETE ONE SELECTED LEAVE REQUEST

function deleteLeaveRequest(index) {
    if (!checkAdminAccess()) return;

    const requests = getStoredArray("leaveRequests", []);

    if (index < 0 || index >= requests.length) return;

    const employeeName = requests[index].employee || "this employee";

    if (!confirm("Delete the leave request of " + employeeName + "?")) {
        return;
    }

    requests.splice(index, 1);

    saveArray("leaveRequests", requests);

    loadAdminLeaveRequests();

    alert("Leave request deleted successfully.");
}


function updateLeaveStatus(index, status) {
    if (!checkAdminAccess()) return;

    if (!["Approved", "Rejected"].includes(status)) return;

    const requests = getStoredArray("leaveRequests", []);

    if (index < 0 || index >= requests.length) return;

    requests[index].status = status;
    saveArray("leaveRequests", requests);

    loadAdminLeaveRequests();
    showMessage(`Leave request ${status.toLowerCase()}.`);
}


/* ---------- ADMIN DASHBOARD COUNTS ---------- */

function loadAdminDashboard() {

    if (!checkAdminAccess()) return;

    const employees = getEmployees();
    const departments = getDepartments();
    const attendance = getAttendance();
    const requests = getStoredArray("leaveRequests", []);

    // Get today's local date
    const now = new Date();

    const today =
        now.getFullYear() + "-" +
        String(now.getMonth() + 1).padStart(2, "0") + "-" +
        String(now.getDate()).padStart(2, "0");

    // Count employees marked Present today
    const presentToday = attendance.filter(record =>
        record.date === today &&
        String(record.status || "").trim().toLowerCase() === "present"
    ).length;

    // Count pending leave requests
    const pendingLeaves = requests.filter(request =>
        request.status === "Pending"
    ).length;

    // Update dashboard cards
    const values = {
        employeeCount: employees.length,
        departmentCount: departments.length,
        presentTodayCount: presentToday,
        leaveRequestCount: pendingLeaves
    };

    Object.entries(values).forEach(([id, value]) => {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }
    });

    // Refresh management sections
    loadAdminEmployees();
    loadDepartments();
    loadAttendance();
    loadAdminLeaveRequests();
}


/* ---------- AUTOMATIC PAGE INITIALIZATION ---------- */

document.addEventListener("DOMContentLoaded", function () {
    const page = window.location.pathname.split("/").pop();

    if (page === "admin.html") {
        if (!checkAdminAccess()) return;
        loadAdminDashboard();
        return;
    }

    if (
        page === "employee.html" ||
        page === "profile.html" ||
        page === "attendance.html" ||
        page === "leave.html" ||
        page === "department.html"
    ) {
        // Do not redirect an admin who opens a shared management page.
        if (localStorage.getItem("adminLoggedIn") !== "true" &&
            !localStorage.getItem("loggedInUser")) {
            window.location.replace("login.html");
            return;
        }
    }

    if (page === "employee.html") {
        loadEmployeeDetails();
    }

    if (page === "profile.html") {
        loadProfileDetails();
    }

    if (page === "leave.html") {
       setLeaveDateLimits();
       loadMyLeaveHistory();
    }

    if (page === "department.html") {
        loadDepartments();
    }

   if (page === "attendance.html") {
       loadEmployeeAttendanceSummary();
}
});


/* ---------- ADMIN DASHBOARD DEPARTMENT TABLE ---------- */

function loadDashboardDepartments() {
    const table = document.getElementById("adminDepartmentTable");
    if (!table) return;

    const departments = getDepartments();

    table.innerHTML = "";

    if (departments.length === 0) {
        table.innerHTML =
            '<tr><td colspan="5">No departments found.</td></tr>';
        return;
    }

    departments.forEach((department, index) => {
        const row = document.createElement("tr");

        [
            department.id,
            department.name,
            department.head || "Not Assigned",
            department.location || "Not Assigned"
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Edit";
        editButton.onclick = () => editDepartment(index);

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.style.marginLeft = "8px";
        deleteButton.onclick = () => deleteDepartment(index);

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        table.appendChild(row);
    });
}


function searchAdminDepartments() {
    const searchInput = document.getElementById("departmentSearch");
    const query = searchInput.value.toLowerCase().trim();
    const rows = document.querySelectorAll("#adminDepartmentTable tr");

    rows.forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(query)
            ? ""
            : "none";
    });
}


function searchAdminLeaveRequests() {
    const input = document.getElementById("leaveSearch");
    const tableBody = document.getElementById("adminLeaveRequests");

    if (!input || !tableBody) return;

    const query = input.value.toLowerCase().trim();

    tableBody.querySelectorAll("tr").forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(query)
            ? ""
            : "none";
    });
}


/* ---------- EMPLOYEE ATTENDANCE SUMMARY ---------- */


function loadEmployeeAttendanceSummary() {
    const employee = getActiveEmployee();

    if (!employee) {
        console.log("No logged-in employee found.");
        return;
    }

    const nameElement = document.getElementById("attendanceEmployeeName");
    if (nameElement) {
        nameElement.textContent = employee.name || "Employee";
    }

    const allRecords = getAttendance();

    // Match attendance using the employee's ID.
    const myRecords = allRecords
    .filter(record => {
        const recordId = String(record.id || "").trim().toLowerCase();
        const employeeId = String(employee.id || "").trim().toLowerCase();

        const recordName = String(record.name || "").trim().toLowerCase();
        const employeeName = String(employee.name || "").trim().toLowerCase();

        return (
            (employeeId && recordId === employeeId) ||
            (employeeName && recordName === employeeName)
        );
    })
        .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));

    const presentDays = myRecords.filter(record =>
        String(record.status || "").toLowerCase() === "present"
    ).length;

    const absentDays = myRecords.filter(record =>
        String(record.status || "").toLowerCase() === "absent"
    ).length;

    const totalDays = presentDays + absentDays;

    const percentage = totalDays > 0
        ? ((presentDays / totalDays) * 100).toFixed(1)
        : "0.0";

    const presentElement = document.getElementById("presentDays");
    const absentElement = document.getElementById("absentDays");
    const totalElement = document.getElementById("totalDays");
    const percentageElement = document.getElementById("attendancePercentage");

    if (presentElement) presentElement.textContent = presentDays;
    if (absentElement) absentElement.textContent = absentDays;
    if (totalElement) totalElement.textContent = totalDays;
    if (percentageElement) percentageElement.textContent = percentage + "%";

    const tableBody = document.getElementById("employeeAttendanceHistory");

    if (!tableBody) return;

    if (myRecords.length === 0) {
        tableBody.innerHTML =
            '<tr><td colspan="4">No attendance records found for your account.</td></tr>';
        return;
    }

    tableBody.innerHTML = myRecords.map(record => {
        const status = String(record.status || "Unknown");
        const statusClass = status.toLowerCase() === "present"
            ? "status-present"
            : status.toLowerCase() === "absent"
                ? "status-absent"
                : "";

        return `
            <tr>
                <td>${escapeHTML(record.date || "")}</td>
                <td>${escapeHTML(record.id || "")}</td>
                <td>${escapeHTML(record.name || "")}</td>
                <td class="${statusClass}">${escapeHTML(status)}</td>
            </tr>
        `;
    }).join("");
}

/* ---------- ADMIN MODULE NAVIGATION ---------- */


function showAdminSection(sectionId) {
    const sectionIds = [
        "employeeManagement",
        "departmentManagement",
        "attendanceManagement",
        "leaveRequests",
        "qrAttendance"
    ];

    // Hide all management sections
    sectionIds.forEach(id => {
        const section = document.getElementById(id);
        if (section) {
            section.style.display = "none";
        }
    });

    // Hide dashboard summary cards and module cards
    const overview = document.getElementById("dashboardOverview");
    const modules = document.getElementById("managementModules");

    if (overview) overview.style.display = "none";
    if (modules) modules.style.display = "grid";

    // Show only the selected section
    const selectedSection = document.getElementById(sectionId);

    if (selectedSection) {
        selectedSection.style.display = "block";
    }

    // Refresh the selected section's information
    if (sectionId === "employeeManagement") {
        if (typeof loadAdminEmployees === "function") {
            loadAdminEmployees();
        }
    }

    if (sectionId === "departmentManagement") {
        if (typeof loadDashboardDepartments === "function") {
            loadDashboardDepartments();
        }
    }

    if (sectionId === "leaveRequests") {
        if (typeof loadAdminLeaveRequests === "function") {
            loadAdminLeaveRequests();
        }
    }

    if (sectionId === "attendanceManagement") {
        if (typeof loadAdminAttendance === "function") {
            loadAdminAttendance();
        }
    }
}


/* ---------- UPDATE EMPLOYEE PROFILE ---------- */

function updateEmployeeProfile(event) {
    event.preventDefault();

    const employee = getActiveEmployee();

    if (!employee) {
        alert("Please log in again.");
        return;
    }

    // Get values from the edit profile form
    const name = document.getElementById("editProfileName").value.trim();
    const email = document.getElementById("editProfileEmail").value.trim();
    const phone = document.getElementById("editProfilePhone").value.trim();
    const department = document.getElementById("editProfileDepartment").value;
    const joiningDate = document.getElementById("editProfileJoiningDate").value;

    // Validate fields
    if (!name || !email || !phone || !department || !joiningDate) {
        alert("Please fill in all fields, including Joining Date.");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    // Get existing employee records
    const users = getStoredArray("registeredUsers", []);
    const employees = getStoredArray("adminEmployees", []);

    // Create updated employee information
    const updated = {
        ...employee,
        name: name,
        email: email,
        phone: phone,
        department: department,
        joiningDate: joiningDate
    };

    // Find employee using employee ID
    const userIndex = users.findIndex(item =>
        String(item.id) === String(employee.id)
    );

    const employeeIndex = employees.findIndex(item =>
        String(item.id) === String(employee.id)
    );

    // Update registered user details
    if (userIndex >= 0) {
        users[userIndex] = {
            ...users[userIndex],
            ...updated
        };
    } else {
        users.push(updated);
    }

    // Update admin employee details
    if (employeeIndex >= 0) {
        employees[employeeIndex] = {
            ...employees[employeeIndex],
            ...updated
        };
    } else {
        employees.push(updated);
    }

    // Save all updated information
    saveArray("registeredUsers", users);
    saveArray("adminEmployees", employees);

    // Update currently logged-in employee
    localStorage.setItem("currentEmployee", JSON.stringify(updated));
    localStorage.setItem("loggedInUser", updated.username || updated.email);
    localStorage.setItem("loggedInUsername", updated.username || updated.email);

    // Refresh displayed profile information
    loadProfileDetails();

    alert("Employee profile updated successfully!");
}

/* ==========================================
   UPDATE DEMO EMPLOYEE DETAILS
   ========================================== */

function updateDemoEmployeeDetails() {

    // Make sure sample employee records are initialized
    getEmployees();

    const employees = getStoredArray("adminEmployees", []);
    const users = getStoredArray("registeredUsers", []);

    employees.forEach(employee => {

        const employeeId = String(
            employee.id || employee.employeeId || ""
        );

        const idMatch = employeeId.match(/^EMP(\d+)$/);

        if (!idMatch) return;

        const idNumber = Number(idMatch[1]);

        // Only update the generated sample employees EMP201-EMP350
        if (idNumber < 201 || idNumber > 350) return;

        const oldEmail = String(employee.email || "");

        // Identify generated sample records, not personal records
        const isDemoEmployee =
            /^sample\d+@example\.com$/i.test(oldEmail) ||
            /@careplus-demo\.test$/i.test(oldEmail);

        if (!isDemoEmployee) return;

        const name = String(employee.name || employee.fullName || "Employee");

        const nameSlug = name
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, ".")
            .replace(/^\.|\.$/g, "");

        // Generate demo contact details
        employee.email =
            nameSlug + ".emp" + idNumber + "@careplus-demo.test";

        if (!employee.phone && !employee.phoneNumber) {
            employee.phone = String(9000000000 + idNumber);
        }

        // Generate a consistent illustrative joining date
        if (!employee.joiningDate && !employee.joining_date) {

            const year = 2018 + (idNumber % 7);
            const month = (idNumber % 12) + 1;
            const day = (idNumber % 27) + 1;

            employee.joiningDate =
                year + "-" +
                String(month).padStart(2, "0") + "-" +
                String(day).padStart(2, "0");
        }

        if (!employee.status) {
            employee.status = "Active";
        }

        // Update the matching registered user, if present
        const userIndex = users.findIndex(user =>
            String(user.id || user.employeeId || "") === employeeId
        );

        if (userIndex !== -1) {
            users[userIndex] = {
                ...users[userIndex],
                email: employee.email,
                phone: employee.phone || employee.phoneNumber,
                joiningDate: employee.joiningDate || employee.joining_date,
                status: employee.status
            };
        }

    });

    // Save updated records
    saveArray("adminEmployees", employees);
    saveArray("registeredUsers", users);

    console.log("Demo employee details updated successfully.");
}


/* ==========================================
   AUTOMATIC DEPARTMENT MANAGER ASSIGNMENT
   ========================================== */

function assignDefaultDepartmentManagers() {

    // Get existing employees and departments
    const employees = getEmployees();
    const departments = getDepartments();

    let updated = false;

    departments.forEach(department => {

        // Preserve managers already assigned
        if (
            department.head &&
            department.head !== "Not Assigned"
        ) {
            return;
        }

        // Find employees belonging to this department
        const departmentEmployees = employees.filter(employee =>
            (employee.department || "").trim().toLowerCase() ===
            department.name.trim().toLowerCase()
        );

        // Select the first matching employee
        if (departmentEmployees.length > 0) {

            const manager = departmentEmployees[0];

            department.head = manager.name;
            department.managerId = manager.id;

            updated = true;
        }
    });

    // Save the updated department records
    if (updated) {
        saveArray("departments", departments);
    }

    console.log("Department managers assigned successfully.");
}

// Run demo data updates and manager assignment
updateDemoEmployeeDetails();
assignDefaultDepartmentManagers();


/* =========================================
   EMPLOYEE UNIQUE QR CODE GENERATION
========================================= */

function generateEmployeeQR(employeeId) {

    const employees = ensureEmployeeQRTokens();

    const employee = employees.find(emp =>
        String(emp.id) === String(employeeId)
    );

    if (!employee) {
        alert("Employee not found!");
        return;
    }

    const qrWindow = window.open("", "_blank", "width=450,height=600");

    if (!qrWindow) {
        alert("Please allow pop-ups to print the employee ID card.");
        return;
    }

    qrWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Employee ID Card</title>
            <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"><\/script>
            <style>
                body {
                    font-family: Arial;
                    text-align: center;
                    padding: 25px;
                }

                .card {
                    border: 2px solid #123b68;
                    border-radius: 15px;
                    padding: 25px;
                    width: 280px;
                    margin: auto;
                }

                h2 {
                    color: #123b68;
                }

                #qrcode {
                    display: flex;
                    justify-content: center;
                    margin: 25px 0;
                }

                button {
                    padding: 10px 20px;
                    background: #123b68;
                    color: white;
                    border: none;
                    border-radius: 6px;
                    cursor: pointer;
                }
            </style>
        </head>

        <body>
            <div class="card">
                <h2>EMPLOYEE ID CARD</h2>

                <h3>${escapeHTML(employee.name)}</h3>

                <p>Employee ID: ${escapeHTML(employee.id)}</p>

                <p>Email: ${escapeHTML(employee.email)}</p>

                <p>Department: ${escapeHTML(employee.department)}</p>

                <p>Designation: ${escapeHTML(employee.designation)}</p>

                <div id="qrcode"></div>

                <p>Scan this QR for attendance.</p>

                <button onclick="window.print()">Print ID Card</button>
            </div>

            <script>
                new QRCode(document.getElementById("qrcode"), {
                    text: ${JSON.stringify(employee.qrToken)},
                    width: 180,
                    height: 180
                });
            <\/script>
        </body>
        </html>
    `);

    qrWindow.document.close();
}


/* =========================================
   ONE SCANNER - AUTOMATIC CHECK IN / OUT
========================================= */

let employeeQRScanner = null;
let qrScanLocked = false;


/* PROCESS EMPLOYEE QR */

function processEmployeeQRScan(qrToken) {

    const employees = ensureEmployeeQRTokens();

    const employee = employees.find(emp =>
        emp.qrToken === qrToken
    );

    if (!employee) {
        return {
            message: "<h2 style='color:red'>Invalid Employee QR Code</h2>"
        };
    }

    const now = new Date();

    const today =
        now.getFullYear() + "-" +
        String(now.getMonth() + 1).padStart(2, "0") + "-" +
        String(now.getDate()).padStart(2, "0");

    const currentTime = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });

    const attendance = getAttendance();

    let record = attendance.find(item =>
        String(item.id) === String(employee.id) &&
        item.date === today
    );

    if (!record) {
        record = {
            id: employee.id,
            name: employee.name,
            department: employee.department || "Not Assigned",
            date: today,
            checkIn: "",
            checkOut: "",
            status: "Not Marked"
        };

        attendance.push(record);
    }

    // FIRST SCAN = CHECK IN

    if (!record.checkIn) {

        record.name = employee.name;
        record.department = employee.department || "Not Assigned";
        record.status = "Present";
        record.checkIn = currentTime;

        saveArray("attendanceRecords", attendance);

        loadAttendance();
        loadAdminDashboard();

        return {
            message:
                "<h2 style='color:green'>CHECK-IN SUCCESSFUL</h2>" +
                "<h3>" + escapeHTML(employee.name) + "</h3>" +
                "<p>Employee ID: " + escapeHTML(employee.id) + "</p>" +
                "<p>Department: " +
                escapeHTML(employee.department || "Not Assigned") +
                "</p>" +
                "<h3>Check-in: " + currentTime + "</h3>" +
                "<h2>ATTENDANCE: PRESENT</h2>"
        };
    }

    // SECOND SCAN = CHECK OUT

    if (!record.checkOut) {

        record.checkOut = currentTime;

        saveArray("attendanceRecords", attendance);

        loadAttendance();
        loadAdminDashboard();

        return {
            message:
                "<h2 style='color:green'>CHECK-OUT SUCCESSFUL</h2>" +
                "<h3>" + escapeHTML(employee.name) + "</h3>" +
                "<p>Employee ID: " + escapeHTML(employee.id) + "</p>" +
                "<h3>Check-out: " + currentTime + "</h3>" +
                "<h2>Have a nice day!</h2>"
        };
    }

    // FURTHER SCANS

    return {
        message:
            "<h2 style='color:orange'>Attendance Already Completed</h2>" +
            "<p>" + escapeHTML(employee.name) + "</p>" +
            "<p>Check-in: " + escapeHTML(record.checkIn) + "</p>" +
            "<p>Check-out: " + escapeHTML(record.checkOut) + "</p>"
    };
}


/* START SCANNER */

async function startEmployeeScanner() {

    if (typeof Html5Qrcode === "undefined") {
        alert("QR scanner library could not load. Check your internet connection.");
        return;
    }

    if (employeeQRScanner) {
        await stopEmployeeScanner();
    }

    qrScanLocked = false;

    const resultBox = document.getElementById("qrScanResult");

    employeeQRScanner = new Html5Qrcode("qrReader");

    try {

        await employeeQRScanner.start(
            { facingMode: "environment" },
            {
                fps: 10,
                qrbox: { width: 250, height: 250 }
            },

            async function(decodedText) {

                if (qrScanLocked) return;

                qrScanLocked = true;

                const result = processEmployeeQRScan(decodedText);

                if (resultBox) {
                    resultBox.innerHTML = result.message;
                }

                // Stop after one scan to prevent accidental duplicate scans.
                await stopEmployeeScanner();
            }
        );

        if (resultBox) {
            resultBox.textContent = "Camera started. Ready to scan.";
        }

    } catch (error) {

        console.error("Camera error:", error);

        if (resultBox) {
            resultBox.textContent =
                "Camera could not start. Please allow camera permission.";
        }

        employeeQRScanner = null;
    }
}


/* STOP SCANNER */

async function stopEmployeeScanner() {

    if (!employeeQRScanner) return;

    try {

        if (employeeQRScanner.isScanning) {
            await employeeQRScanner.stop();
        }

        await employeeQRScanner.clear();

    } catch (error) {
        console.log("Scanner stopped.");
    }

    employeeQRScanner = null;
    qrScanLocked = false;
}

/* =========================================
   EMPLOYEE PERSONAL QR CODE
========================================= */

function loadMyEmployeeQRCode(employee) {

    if (!employee || !employee.id) return;

    const employees = getStoredArray("adminEmployees", []);

    let savedEmployee = employees.find(emp =>
        String(emp.id) === String(employee.id)
    );

    // Keep the QR token connected to the admin employee record.
    if (!savedEmployee) {
        savedEmployee = { ...employee };
        employees.push(savedEmployee);
    }

    // Generate a unique token only if one does not already exist.
    if (!savedEmployee.qrToken) {

        let token;
        const existingTokens = new Set(
            employees
                .filter(emp => emp !== savedEmployee)
                .map(emp => emp.qrToken)
                .filter(Boolean)
        );

        do {
            const bytes = new Uint8Array(24);
            crypto.getRandomValues(bytes);

            token = Array.from(bytes)
                .map(value => value.toString(16).padStart(2, "0"))
                .join("");

        } while (existingTokens.has(token));

        savedEmployee.qrToken = token;
    }

    // Save the same token in the employee account.
    employee.qrToken = savedEmployee.qrToken;

    saveArray("adminEmployees", employees);

    const users = getStoredArray("registeredUsers", []);

    users.forEach(user => {
        if (String(user.id || user.employeeId) === String(employee.id)) {
            user.qrToken = savedEmployee.qrToken;
        }
    });

    saveArray("registeredUsers", users);

    localStorage.setItem("currentEmployee", JSON.stringify(employee));

    // Display the QR code in the employee dashboard.
    const qrContainer = document.getElementById("employeeQRCode");
    const idElement = document.getElementById("employeeQRId");

    if (!qrContainer) return;

    qrContainer.innerHTML = "";

    if (idElement) {
        idElement.textContent = "Employee ID: " + employee.id;
    }

    if (typeof QRCode === "undefined") {
        qrContainer.textContent =
            "QR library could not load. Please refresh the page.";
        return;
    }

    new QRCode(qrContainer, {
        text: savedEmployee.qrToken,
        width: 190,
        height: 190,
        correctLevel: QRCode.CorrectLevel.H
    });
}


/* =========================================
   PRINT MY EMPLOYEE QR ID CARD
========================================= */

function printMyEmployeeQR() {

    const employee = getActiveEmployee();

    if (!employee) {
        alert("Employee details not found. Please log in again.");
        return;
    }

    // Ensure this employee has a saved QR token.
    loadMyEmployeeQRCode(employee);

    const employees = getStoredArray("adminEmployees", []);

    const savedEmployee = employees.find(emp =>
        String(emp.id) === String(employee.id)
    );

    if (!savedEmployee || !savedEmployee.qrToken) {
        alert("Could not generate your QR code. Please try again.");
        return;
    }

    const printWindow = window.open("", "_blank", "width=450,height=600");

    if (!printWindow) {
        alert("Please allow pop-ups to print your ID card.");
        return;
    }

    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Employee ID Card</title>
            <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"><\/script>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    text-align: center;
                    padding: 25px;
                }

                .card {
                    width: 290px;
                    margin: auto;
                    padding: 25px;
                    border: 2px solid #123b68;
                    border-radius: 15px;
                }

                h2 { color: #123b68; }

                #printQR {
                    display: flex;
                    justify-content: center;
                    margin: 20px;
                }

                button {
                    padding: 10px 20px;
                    background: #123b68;
                    color: white;
                    border: 0;
                    border-radius: 6px;
                }
            </style>
        </head>
        <body>
            <div class="card">
                <h2>EMPLOYEE ID CARD</h2>
                <h3>${escapeHTML(employee.name || "Employee")}</h3>
                <p>Employee ID: ${escapeHTML(employee.id)}</p>
                <p>Department: ${escapeHTML(employee.department || "Not Assigned")}</p>
                <p>Designation: ${escapeHTML(employee.designation || "Employee")}</p>
                <div id="printQR"></div>
                <p>Scan for attendance</p>
                <button onclick="window.print()">Print Card</button>
            </div>

            <script>
                new QRCode(document.getElementById("printQR"), {
                    text: ${JSON.stringify(savedEmployee.qrToken)},
                    width: 180,
                    height: 180
                });
            <\/script>
        </body>
        </html>
    `);

    printWindow.document.close();
}
