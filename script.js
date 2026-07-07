// ===============================
// MHE FLEET MASTER LIST
// Robinsons Supermarket DC Calamba
// ===============================

const STORAGE_KEY = "mheEquipmentData";
const HISTORY_KEY = "mheHistoryData";
const DOWNTIME_KEY = "mheDowntimeLog";

// Default master list (used only the FIRST time, or after Reset Data)
const defaultEquipment = [

    // REACH TRUCK
    { id: "RT-001", name: "Reach Truck 1", type: "Reach Truck", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "RT-002", name: "Reach Truck 2", type: "Reach Truck", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "RT-003", name: "Reach Truck 3", type: "Reach Truck", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "RT-004", name: "Reach Truck 4", type: "Reach Truck", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "RT-005", name: "Reach Truck 5", type: "Reach Truck", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "RT-006", name: "Reach Truck 6", type: "Reach Truck", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "RT-007", name: "Reach Truck 7", type: "Reach Truck", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "RT-008", name: "Reach Truck 8", type: "Reach Truck", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "RT-009", name: "Reach Truck 9", type: "Reach Truck", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "RT-010", name: "Reach Truck 10", type: "Reach Truck", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "RT-011", name: "Reach Truck 11", type: "Reach Truck", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "RT-012", name: "Reach Truck 12", type: "Reach Truck", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "RT-013", name: "Reach Truck 13", type: "Reach Truck", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "RT-014", name: "Reach Truck 14", type: "Reach Truck", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },

    // DOUBLE DEEP
    { id: "DDRT-001", name: "RT 4.5m", type: "Reach Truck Double Deep", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },

    // REACH TRUCK SERVICE
    { id: "RTS-001", name: "Reach Truck Service Unit 1", type: "Reach Truck Service Unit", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "RTS-002", name: "Reach Truck Service Unit 2", type: "Reach Truck Service Unit", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },

    // POWER PALLET SHORT FORK
    { id: "PPT-001", name: "Power Pallet Truck 1", type: "Power Pallet Short Fork", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "PPT-002", name: "Power Pallet Truck 2", type: "Power Pallet Short Fork", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "PPT-003", name: "Power Pallet Truck 3", type: "Power Pallet Short Fork", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "PPT-004", name: "Power Pallet Truck 4", type: "Power Pallet Short Fork", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "PPT-005", name: "Power Pallet Truck 5", type: "Power Pallet Short Fork", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "PPT-006", name: "Power Pallet Truck 6", type: "Power Pallet Short Fork", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "PPT-007", name: "Power Pallet Truck 7", type: "Power Pallet Short Fork", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "PPT-008", name: "Power Pallet Truck 8", type: "Power Pallet Short Fork", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "PPT-009", name: "Power Pallet Truck 9", type: "Power Pallet Short Fork", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "PPT-010", name: "Power Pallet Truck 10", type: "Power Pallet Short Fork", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "PPT-011", name: "Power Pallet Truck 11", type: "Power Pallet Short Fork", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "PPT-012", name: "Power Pallet Truck 12", type: "Power Pallet Short Fork", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },

    // POWER PALLET SERVICE UNIT
    { id: "PPTS-001", name: "Power Pallet Service Unit 1", type: "Power Pallet Service Unit", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "PPTS-002", name: "Power Pallet Service Unit 2", type: "Power Pallet Service Unit", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },

    // POWER PALLET LONG FORK
    { id: "PPLF-001", name: "Power Pallet Long Fork 1", type: "Power Pallet Long Fork", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "PPLF-002", name: "Power Pallet Long Fork 2", type: "Power Pallet Long Fork", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "PPLF-003", name: "Power Pallet Long Fork 3", type: "Power Pallet Long Fork", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "PPLF-004", name: "Power Pallet Long Fork 4", type: "Power Pallet Long Fork", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },

    // COUNTER BALANCE
    { id: "CBT-001", name: "Counter Balance Truck 1", type: "Counter Balance Truck", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "CBT-002", name: "Counter Balance Truck 2", type: "Counter Balance Truck", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "CBT-003", name: "Counter Balance Truck 3", type: "Counter Balance Truck", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },

    // SCISSOR LIFT
    { id: "SL-RED", name: "Scissor Lift Red", type: "Scissor Lift", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null },
    { id: "SL-GREEN", name: "Scissor Lift Green", type: "Scissor Lift", status: "Operational", problem: "-", action: "-", dateDown: null, dateRepaired: null }

];

// ===============================
// STATE
// ===============================

let equipment = loadEquipment();
let history = loadHistory();
let downtimeLog = loadDowntimeLog();
let currentWeekDate = new Date();

function loadEquipment() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        try { return JSON.parse(saved); }
        catch (e) { console.error("Corrupted equipment data, loading defaults.", e); }
    }
    return JSON.parse(JSON.stringify(defaultEquipment));
}

function persistEquipment() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(equipment));
}

function loadHistory() {
    const saved = localStorage.getItem(HISTORY_KEY);
    if (saved) {
        try { return JSON.parse(saved); }
        catch (e) { console.error("Corrupted history data.", e); }
    }
    return [];
}

function persistHistory() {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

function loadDowntimeLog() {
    const saved = localStorage.getItem(DOWNTIME_KEY);
    if (saved) {
        try { return JSON.parse(saved); }
        catch (e) { console.error("Corrupted downtime log.", e); }
    }
    return [];
}

function persistDowntimeLog() {
    localStorage.setItem(DOWNTIME_KEY, JSON.stringify(downtimeLog));
}

// ===============================
// DOM REFERENCES
// ===============================

const navLinks = document.querySelectorAll(".nav-link-page");
const pages = document.querySelectorAll(".page");

const searchInput = document.getElementById("searchInput");
const filterStatus = document.getElementById("filterStatus");
const filterType = document.getElementById("filterType");
const equipmentTableBody = document.getElementById("equipmentTable");
const noResultsEl = document.getElementById("noResults");

const attentionTableBody = document.getElementById("attentionTable");
const noAttentionEl = document.getElementById("noAttention");
const dailyBadge = document.getElementById("dailyBadge");

const masterTableBody = document.getElementById("masterTable");
const masterSearchInput = document.getElementById("masterSearchInput");
const addEquipmentBtn = document.getElementById("addEquipmentBtn");
const typeSuggestions = document.getElementById("typeSuggestions");

const weeklyReportTableBody = document.getElementById("weeklyReportTable");
const noWeeklyDataEl = document.getElementById("noWeeklyData");
const weekRangeLabel = document.getElementById("weekRangeLabel");
const weeklySummaryEl = document.getElementById("weeklySummary");
const prevWeekBtn = document.getElementById("prevWeekBtn");
const nextWeekBtn = document.getElementById("nextWeekBtn");
const thisWeekBtn = document.getElementById("thisWeekBtn");
const weekJumpInput = document.getElementById("weekJumpInput");
const exportWeeklyCsvBtn = document.getElementById("exportWeeklyCsvBtn");

const historyTableBody = document.getElementById("historyTable");
const historySearchInput = document.getElementById("historySearchInput");
const noHistoryEl = document.getElementById("noHistory");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");

const resetDataBtn = document.getElementById("resetDataBtn");
const exportBackupBtn = document.getElementById("exportBackupBtn");
const importBackupBtn = document.getElementById("importBackupBtn");
const importFileInput = document.getElementById("importFileInput");

// Modals
const editModalEl = document.getElementById("editModal");
const editModal = new bootstrap.Modal(editModalEl);
const modalUnitId = document.getElementById("modalUnitId");
const editId = document.getElementById("editId");
const editStatus = document.getElementById("editStatus");
const editDateDown = document.getElementById("editDateDown");
const editDateRepaired = document.getElementById("editDateRepaired");
const editProblem = document.getElementById("editProblem");
const editAction = document.getElementById("editAction");
const saveEditBtn = document.getElementById("saveEditBtn");

const masterModalEl = document.getElementById("masterModal");
const masterModal = new bootstrap.Modal(masterModalEl);
const masterModalTitle = document.getElementById("masterModalTitle");
const masterEditMode = document.getElementById("masterEditMode");
const masterOriginalId = document.getElementById("masterOriginalId");
const masterId = document.getElementById("masterId");
const masterName = document.getElementById("masterName");
const masterType = document.getElementById("masterType");
const saveMasterBtn = document.getElementById("saveMasterBtn");

const saveToastEl = document.getElementById("saveToast");
const saveToast = new bootstrap.Toast(saveToastEl, { delay: 1800 });
const saveToastMsg = document.getElementById("saveToastMsg");

// ===============================
// NAVIGATION (Sidebar page switching)
// ===============================

navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = link.dataset.page;

        navLinks.forEach(l => l.classList.remove("active"));
        link.classList.add("active");

        pages.forEach(p => p.classList.remove("active"));
        document.getElementById("page-" + target).classList.add("active");

        renderAll();
    });
});

// ===============================
// HELPERS: FORMATTING
// ===============================

function statusClass(status) {
    return "status-" + status.replace(/\s+/g, "-");
}

function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str == null ? "" : str;
    return div.innerHTML;
}

function showToast(message) {
    saveToastMsg.innerHTML = `<i class="bi bi-check-circle"></i> ${escapeHtml(message)}`;
    saveToast.show();
}

function getTypes() {
    return [...new Set(equipment.map(item => item.type))].sort();
}

function pad(n) {
    return String(n).padStart(2, "0");
}

// Converts a Date object into a value usable by <input type="datetime-local">
function toDatetimeLocalValue(date) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

// Nicely formats a datetime-local string for display
function formatDateTime(value) {
    if (!value) return "-";
    const d = new Date(value);
    if (isNaN(d.getTime())) return "-";
    return d.toLocaleString("en-PH", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

// Computes downtime duration in Hours / Days / Months between two datetime-local strings
// If endValue is empty/null, duration is computed up to "now" (ongoing downtime)
function formatDuration(startValue, endValue) {
    if (!startValue) return "-";
    const start = new Date(startValue);
    const end = endValue ? new Date(endValue) : new Date();
    let ms = end - start;
    if (isNaN(ms) || ms < 0) ms = 0;

    const totalHours = ms / 3600000;

    if (totalHours < 24) {
        const h = Math.floor(totalHours);
        const m = Math.floor((ms % 3600000) / 60000);
        return `${h}h ${m}m`;
    }

    const totalDays = Math.floor(totalHours / 24);

    if (totalDays < 30) {
        const remHours = Math.floor(totalHours % 24);
        return `${totalDays}d ${remHours}h`;
    }

    const months = Math.floor(totalDays / 30);
    const remDays = totalDays % 30;
    return `${months}mo ${remDays}d`;
}

function populateTypeOptions() {
    const types = getTypes();

    filterType.innerHTML = `<option value="">All Equipment Type</option>`;
    types.forEach(type => {
        const opt = document.createElement("option");
        opt.value = type;
        opt.textContent = type;
        filterType.appendChild(opt);
    });

    typeSuggestions.innerHTML = "";
    types.forEach(type => {
        const opt = document.createElement("option");
        opt.value = type;
        typeSuggestions.appendChild(opt);
    });
}

// ===============================
// RENDER: DASHBOARD
// ===============================

function renderDashboard() {
    const total = equipment.length;
    const operational = equipment.filter(e => e.status === "Operational").length;
    const notOperational = equipment.filter(e => e.status === "Not Operational").length;

    document.getElementById("countTotal").textContent = total;
    document.getElementById("countOperational").textContent = operational;
    document.getElementById("countNotOperational").textContent = notOperational;

    // Badge on Daily Monitoring nav link
    if (notOperational > 0) {
        dailyBadge.textContent = notOperational;
        dailyBadge.classList.remove("d-none");
    } else {
        dailyBadge.classList.add("d-none");
    }

    // Units needing attention table
    const needsAttention = equipment.filter(e => e.status === "Not Operational");
    attentionTableBody.innerHTML = "";

    if (needsAttention.length === 0) {
        noAttentionEl.classList.remove("d-none");
    } else {
        noAttentionEl.classList.add("d-none");
        needsAttention.forEach(item => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${escapeHtml(item.id)}</td>
                <td>${escapeHtml(item.name)}</td>
                <td><span class="status-badge ${statusClass(item.status)}">${escapeHtml(item.status)}</span></td>
                <td>${formatDateTime(item.dateDown)}</td>
                <td><span class="downtime-badge">${formatDuration(item.dateDown, null)}</span></td>
                <td class="problem-cell">${escapeHtml(item.problem)}</td>
            `;
            attentionTableBody.appendChild(row);
        });
    }
}

// ===============================
// RENDER: DAILY MONITORING TABLE
// ===============================

function renderDailyTable() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const statusVal = filterStatus.value;
    const typeVal = filterType.value;

    const filtered = equipment.filter(item => {
        const matchesSearch =
            !searchTerm ||
            item.id.toLowerCase().includes(searchTerm) ||
            item.name.toLowerCase().includes(searchTerm);
        const matchesStatus = !statusVal || item.status === statusVal;
        const matchesType = !typeVal || item.type === typeVal;
        return matchesSearch && matchesStatus && matchesType;
    });

    equipmentTableBody.innerHTML = "";

    if (filtered.length === 0) {
        noResultsEl.classList.remove("d-none");
    } else {
        noResultsEl.classList.add("d-none");
    }

    filtered.forEach(item => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${escapeHtml(item.id)}</td>
            <td>${escapeHtml(item.name)}</td>
            <td>${escapeHtml(item.type)}</td>
            <td><span class="status-badge ${statusClass(item.status)}">${escapeHtml(item.status)}</span></td>
            <td>${formatDateTime(item.dateDown)}</td>
            <td>${formatDateTime(item.dateRepaired)}</td>
            <td class="problem-cell">${escapeHtml(item.problem)}</td>
            <td class="action-cell">${escapeHtml(item.action)}</td>
            <td class="text-center">
                <button class="btn btn-sm btn-outline-primary edit-btn" data-id="${escapeHtml(item.id)}">
                    <i class="bi bi-pencil-square"></i> Edit
                </button>
            </td>
        `;
        equipmentTableBody.appendChild(row);
    });

    document.querySelectorAll(".edit-btn").forEach(btn => {
        btn.addEventListener("click", () => openEditModal(btn.dataset.id));
    });
}

function openEditModal(id) {
    const item = equipment.find(e => e.id === id);
    if (!item) return;

    modalUnitId.textContent = item.id;
    editId.value = item.id;
    editStatus.value = item.status;
    editDateDown.value = item.dateDown || "";
    editDateRepaired.value = item.dateRepaired || "";
    editProblem.value = item.problem === "-" ? "" : item.problem;
    editAction.value = item.action === "-" ? "" : item.action;

    editModal.show();
}

// Auto-suggest current date/time when switching status (still editable by the user)
editStatus.addEventListener("change", () => {
    const now = toDatetimeLocalValue(new Date());
    if (editStatus.value === "Not Operational" && !editDateDown.value) {
        editDateDown.value = now;
    }
    if (editStatus.value === "Operational" && !editDateRepaired.value) {
        editDateRepaired.value = now;
    }
});

saveEditBtn.addEventListener("click", () => {
    const id = editId.value;
    const item = equipment.find(e => e.id === id);
    if (!item) return;

    const oldStatus = item.status;
    const newStatus = editStatus.value;
    const newDateDown = editDateDown.value || null;
    const newDateRepaired = editDateRepaired.value || null;
    const newProblem = editProblem.value.trim() || "-";
    const newAction = editAction.value.trim() || "-";

    item.status = newStatus;
    item.dateDown = newDateDown;
    item.dateRepaired = newDateRepaired;
    item.problem = newProblem;
    item.action = newAction;

    persistEquipment();

    // ---- Update downtime log (used by Weekly Report) ----
    let openRecord = downtimeLog.find(r => r.id === item.id && !r.dateRepaired);

    if (newStatus === "Not Operational") {
        if (openRecord) {
            openRecord.dateDown = newDateDown || openRecord.dateDown;
            openRecord.problem = newProblem;
            openRecord.action = newAction;
        } else {
            downtimeLog.push({
                id: item.id,
                name: item.name,
                type: item.type,
                dateDown: newDateDown || toDatetimeLocalValue(new Date()),
                dateRepaired: null,
                problem: newProblem,
                action: newAction
            });
        }
    } else {
        // status is Operational
        if (openRecord) {
            openRecord.dateRepaired = newDateRepaired || toDatetimeLocalValue(new Date());
            openRecord.problem = newProblem;
            openRecord.action = newAction;
        } else if (newDateDown && newDateRepaired) {
            // Manually entered a completed downtime event without it being "open"
            downtimeLog.push({
                id: item.id,
                name: item.name,
                type: item.type,
                dateDown: newDateDown,
                dateRepaired: newDateRepaired,
                problem: newProblem,
                action: newAction
            });
        }
    }
    persistDowntimeLog();

    // ---- Log to general history (audit trail) ----
    history.unshift({
        timestamp: new Date().toLocaleString("en-PH"),
        id: item.id,
        name: item.name,
        oldStatus: oldStatus,
        newStatus: newStatus,
        problem: newProblem,
        action: newAction
    });
    persistHistory();

    renderAll();
    editModal.hide();
    showToast("Saved successfully!");
});

// ===============================
// RENDER: EQUIPMENT MASTER (CRUD)
// ===============================

function renderMasterTable() {
    const searchTerm = masterSearchInput.value.trim().toLowerCase();

    const filtered = equipment.filter(item =>
        !searchTerm ||
        item.id.toLowerCase().includes(searchTerm) ||
        item.name.toLowerCase().includes(searchTerm)
    );

    masterTableBody.innerHTML = "";

    filtered.forEach(item => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${escapeHtml(item.id)}</td>
            <td>${escapeHtml(item.name)}</td>
            <td>${escapeHtml(item.type)}</td>
            <td><span class="status-badge ${statusClass(item.status)}">${escapeHtml(item.status)}</span></td>
            <td class="text-center">
                <button class="btn btn-sm btn-outline-primary edit-master-btn" data-id="${escapeHtml(item.id)}">
                    <i class="bi bi-pencil-square"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger delete-btn" data-id="${escapeHtml(item.id)}">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        `;
        masterTableBody.appendChild(row);
    });

    document.querySelectorAll(".edit-master-btn").forEach(btn => {
        btn.addEventListener("click", () => openMasterModal("edit", btn.dataset.id));
    });

    document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", () => deleteEquipment(btn.dataset.id));
    });
}

function openMasterModal(mode, id) {
    populateTypeOptions();

    if (mode === "add") {
        masterModalTitle.textContent = "Add Equipment";
        masterEditMode.value = "add";
        masterOriginalId.value = "";
        masterId.value = "";
        masterId.disabled = false;
        masterName.value = "";
        masterType.value = "";
    } else {
        const item = equipment.find(e => e.id === id);
        if (!item) return;

        masterModalTitle.textContent = "Edit Equipment";
        masterEditMode.value = "edit";
        masterOriginalId.value = item.id;
        masterId.value = item.id;
        masterId.disabled = true;
        masterName.value = item.name;
        masterType.value = item.type;
    }

    masterModal.show();
}

addEquipmentBtn.addEventListener("click", () => openMasterModal("add"));

saveMasterBtn.addEventListener("click", () => {
    const mode = masterEditMode.value;
    const idVal = masterId.value.trim();
    const nameVal = masterName.value.trim();
    const typeVal = masterType.value.trim();

    if (!idVal || !nameVal || !typeVal) {
        alert("Please fill in Unit ID, Equipment Name, and Equipment Type.");
        return;
    }

    if (mode === "add") {
        const exists = equipment.some(e => e.id.toLowerCase() === idVal.toLowerCase());
        if (exists) {
            alert("Unit ID already exists. Please use a unique Unit ID.");
            return;
        }

        equipment.push({
            id: idVal,
            name: nameVal,
            type: typeVal,
            status: "Operational",
            problem: "-",
            action: "-",
            dateDown: null,
            dateRepaired: null
        });

        showToast("Equipment added successfully!");
    } else {
        const originalId = masterOriginalId.value;
        const item = equipment.find(e => e.id === originalId);
        if (!item) return;

        item.name = nameVal;
        item.type = typeVal;

        showToast("Equipment updated successfully!");
    }

    persistEquipment();
    renderAll();
    masterModal.hide();
});

function deleteEquipment(id) {
    const item = equipment.find(e => e.id === id);
    if (!item) return;

    const confirmDelete = confirm(`Delete "${item.id} - ${item.name}"? This cannot be undone.`);
    if (!confirmDelete) return;

    equipment = equipment.filter(e => e.id !== id);
    persistEquipment();
    renderAll();
    showToast("Equipment deleted.");
}

// ===============================
// RENDER: WEEKLY REPORT
// ===============================

function getWeekRange(baseDate) {
    const d = new Date(baseDate);
    const day = d.getDay(); // 0 = Sunday ... 6 = Saturday
    const diffToMonday = day === 0 ? -6 : 1 - day;

    const monday = new Date(d);
    monday.setHours(0, 0, 0, 0);
    monday.setDate(d.getDate() + diffToMonday);

    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    sunday.setHours(23, 59, 59, 999);

    return { monday, sunday };
}

function formatWeekLabel(monday, sunday) {
    const opts = { month: "short", day: "numeric", year: "numeric" };
    return `Week of ${monday.toLocaleDateString("en-PH", opts)} - ${sunday.toLocaleDateString("en-PH", opts)}`;
}

function renderWeeklyReport() {
    const { monday, sunday } = getWeekRange(currentWeekDate);
    weekRangeLabel.textContent = formatWeekLabel(monday, sunday);
    weekJumpInput.value = `${monday.getFullYear()}-${pad(monday.getMonth() + 1)}-${pad(monday.getDate())}`;

    const filtered = downtimeLog.filter(r => {
        if (!r.dateDown) return false;
        const d = new Date(r.dateDown);
        return d >= monday && d <= sunday;
    }).sort((a, b) => new Date(a.dateDown) - new Date(b.dateDown));

    weeklyReportTableBody.innerHTML = "";

    if (filtered.length === 0) {
        noWeeklyDataEl.classList.remove("d-none");
    } else {
        noWeeklyDataEl.classList.add("d-none");
    }

    filtered.forEach(r => {
        const isOngoing = !r.dateRepaired;
        const statusLabel = isOngoing ? "Still Not Operational" : "Repaired";
        const statusColorClass = isOngoing ? "status-Not-Operational" : "status-Operational";

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${escapeHtml(r.id)}</td>
            <td>${escapeHtml(r.name)}</td>
            <td>${formatDateTime(r.dateDown)}</td>
            <td class="problem-cell">${escapeHtml(r.problem)}</td>
            <td><span class="status-badge ${statusColorClass}">${statusLabel}</span></td>
            <td><span class="downtime-badge">${formatDuration(r.dateDown, r.dateRepaired)}</span></td>
        `;
        weeklyReportTableBody.appendChild(row);
    });

    const uniqueUnits = new Set(filtered.map(r => r.id)).size;
    weeklySummaryEl.textContent = `${uniqueUnits} unit${uniqueUnits === 1 ? "" : "s"} had problem${uniqueUnits === 1 ? "" : "s"} this week (${filtered.length} record${filtered.length === 1 ? "" : "s"}).`;
}

prevWeekBtn.addEventListener("click", () => {
    currentWeekDate.setDate(currentWeekDate.getDate() - 7);
    renderWeeklyReport();
});

nextWeekBtn.addEventListener("click", () => {
    currentWeekDate.setDate(currentWeekDate.getDate() + 7);
    renderWeeklyReport();
});

thisWeekBtn.addEventListener("click", () => {
    currentWeekDate = new Date();
    renderWeeklyReport();
});

weekJumpInput.addEventListener("change", () => {
    if (!weekJumpInput.value) return;
    currentWeekDate = new Date(weekJumpInput.value + "T00:00:00");
    renderWeeklyReport();
});

exportWeeklyCsvBtn.addEventListener("click", () => {
    const { monday, sunday } = getWeekRange(currentWeekDate);
    const filtered = downtimeLog.filter(r => {
        if (!r.dateDown) return false;
        const d = new Date(r.dateDown);
        return d >= monday && d <= sunday;
    });

    const headers = ["Unit ID", "Equipment Name", "Date/Time Down", "Reason", "Status", "Downtime"];
    const rows = filtered.map(r => [
        r.id,
        r.name,
        formatDateTime(r.dateDown),
        r.problem,
        r.dateRepaired ? "Repaired" : "Still Not Operational",
        formatDuration(r.dateDown, r.dateRepaired)
    ]);

    const csvContent = [headers, ...rows]
        .map(row => row.map(field => `"${String(field).replace(/"/g, '""')}"`).join(","))
        .join("\n");

    downloadFile(csvContent, `MHE_Weekly_Report_${dateStamp()}.csv`, "text/csv");
});

// ===============================
// RENDER: EQUIPMENT HISTORY
// ===============================

function renderHistory() {
    const searchTerm = historySearchInput.value.trim().toLowerCase();

    const filtered = history.filter(h =>
        !searchTerm ||
        h.id.toLowerCase().includes(searchTerm) ||
        h.name.toLowerCase().includes(searchTerm)
    );

    historyTableBody.innerHTML = "";

    if (filtered.length === 0) {
        noHistoryEl.classList.remove("d-none");
    } else {
        noHistoryEl.classList.add("d-none");
    }

    filtered.forEach(h => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${escapeHtml(h.timestamp)}</td>
            <td>${escapeHtml(h.id)}</td>
            <td>${escapeHtml(h.name)}</td>
            <td>
                <span class="status-badge ${statusClass(h.oldStatus)}">${escapeHtml(h.oldStatus)}</span>
                <i class="bi bi-arrow-right mx-1"></i>
                <span class="status-badge ${statusClass(h.newStatus)}">${escapeHtml(h.newStatus)}</span>
            </td>
            <td class="problem-cell">${escapeHtml(h.problem)}</td>
            <td class="action-cell">${escapeHtml(h.action)}</td>
        `;
        historyTableBody.appendChild(row);
    });
}

clearHistoryBtn.addEventListener("click", () => {
    const confirmClear = confirm("Clear all history logs? This cannot be undone.");
    if (!confirmClear) return;

    history = [];
    persistHistory();
    renderAll();
    showToast("History cleared.");
});

// ===============================
// SETTINGS: RESET / BACKUP / IMPORT
// ===============================

resetDataBtn.addEventListener("click", () => {
    const confirmReset = confirm(
        "This will erase all saved status/date/problem/action updates and restore the original master list. Continue?"
    );
    if (!confirmReset) return;

    equipment = JSON.parse(JSON.stringify(defaultEquipment));
    persistEquipment();
    renderAll();
    showToast("Data reset to default master list.");
});

exportBackupBtn.addEventListener("click", () => {
    const backup = { equipment, history, downtimeLog, exportedAt: new Date().toISOString() };
    downloadFile(JSON.stringify(backup, null, 2), `MHE_Backup_${dateStamp()}.json`, "application/json");
});

importBackupBtn.addEventListener("click", () => importFileInput.click());

importFileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const data = JSON.parse(event.target.result);
            if (!Array.isArray(data.equipment)) {
                alert("Invalid backup file: missing equipment data.");
                return;
            }

            const confirmImport = confirm("This will replace your current data with the backup file. Continue?");
            if (!confirmImport) return;

            equipment = data.equipment;
            history = Array.isArray(data.history) ? data.history : [];
            downtimeLog = Array.isArray(data.downtimeLog) ? data.downtimeLog : [];

            persistEquipment();
            persistHistory();
            persistDowntimeLog();
            renderAll();
            showToast("Backup imported successfully!");
        } catch (err) {
            alert("Failed to read backup file. Please check the file format.");
            console.error(err);
        }
        importFileInput.value = "";
    };
    reader.readAsText(file);
});

// ===============================
// GENERAL HELPERS
// ===============================

function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function dateStamp() {
    const d = new Date();
    return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
}

// ===============================
// EVENTS: SEARCH & FILTER
// ===============================

searchInput.addEventListener("input", renderDailyTable);
filterStatus.addEventListener("change", renderDailyTable);
filterType.addEventListener("change", renderDailyTable);
masterSearchInput.addEventListener("input", renderMasterTable);
historySearchInput.addEventListener("input", renderHistory);

// ===============================
// RENDER ALL (called on nav switch + after any data change)
// ===============================

function renderAll() {
    populateTypeOptions();
    renderDashboard();
    renderDailyTable();
    renderMasterTable();
    renderWeeklyReport();
    renderHistory();
}

// ===============================
// INITIAL RENDER
// ===============================

renderAll();
