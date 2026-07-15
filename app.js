// Mock Data
let students = [
    { rollNo: "CSE001", name: "Aravind Swamy", email: "aravind.s@university.edu", phone: "9876543210", dept: "CSE", year: "3rd", section: "A", attendance: 88, status: "Present" },
    { rollNo: "CSE002", name: "Bhavana K", email: "bhavana.k@university.edu", phone: "9876543211", dept: "CSE", year: "3rd", section: "A", attendance: 72, status: "Present" },
    { rollNo: "CSE003", name: "Dinesh Kumar", email: "dinesh.k@university.edu", phone: "9876543212", dept: "CSE", year: "3rd", section: "A", attendance: 91, status: "Present" },
    { rollNo: "CSE004", name: "Harish R", email: "harish.r@university.edu", phone: "9876543213", dept: "CSE", year: "3rd", section: "A", attendance: 64, status: "Absent" },
    { rollNo: "CSE005", name: "Janani S", email: "janani.s@university.edu", phone: "9876543214", dept: "CSE", year: "3rd", section: "A", attendance: 96, status: "Present" },
    
    { rollNo: "IT001", name: "Manoj Kumar", email: "manoj.k@university.edu", phone: "9876543215", dept: "IT", year: "2nd", section: "B", attendance: 85, status: "Present" },
    { rollNo: "IT002", name: "Nisha Patel", email: "nisha.p@university.edu", phone: "9876543216", dept: "IT", year: "2nd", section: "B", attendance: 74, status: "Present" },
    { rollNo: "IT003", name: "Rahul Roy", email: "rahul.r@university.edu", phone: "9876543217", dept: "IT", year: "2nd", section: "B", attendance: 92, status: "Present" },
    
    { rollNo: "ECE001", name: "Priya Dharshini", email: "priya.d@university.edu", phone: "9876543218", dept: "ECE", year: "4th", section: "A", attendance: 78, status: "Present" },
    { rollNo: "ECE002", name: "Suresh Raina", email: "suresh.r@university.edu", phone: "9876543219", dept: "ECE", year: "4th", section: "A", attendance: 58, status: "Absent" }
];

// Initialize and Setup Event Listeners
document.addEventListener("DOMContentLoaded", () => {
    setupNavigation();
    updateDashboardStats();
    renderStudentsList();
    setupAttendanceRoster();
    setupReportsAndAnalytics();
    setupAddStudent();
    setupCopyButtons();
});

// Toast Notifications
function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type === "error" ? "error" : ""}`;
    toast.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            ${type === "success" 
                ? '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>' 
                : '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>'}
        </svg>
        <span>${message}</span>
    `;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = "slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) reverse forwards";
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// 1. Navigation Controller
function setupNavigation() {
    const navItems = document.querySelectorAll(".nav-item");
    const panels = document.querySelectorAll(".panel");

    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const targetPanelId = item.getAttribute("data-target");

            navItems.forEach(nav => nav.classList.remove("active"));
            panels.forEach(panel => panel.classList.remove("active"));

            item.classList.add("active");
            document.getElementById(targetPanelId).classList.add("active");

            // Custom refreshes for specific panels
            if (targetPanelId === "panel-dashboard") {
                updateDashboardStats();
            } else if (targetPanelId === "panel-reports") {
                setupReportsAndAnalytics();
            } else if (targetPanelId === "panel-attendance") {
                setupAttendanceRoster();
            } else if (targetPanelId === "panel-students") {
                renderStudentsList();
            }
        });
    });
}

// 2. Dashboard Stats Calculator
function updateDashboardStats() {
    const totalStudents = students.length;
    const uniqueDepts = new Set(students.map(s => s.dept)).size;
    
    // Faculty Mock Count (fixed at 12 as per original schema)
    document.getElementById("stat-students").innerText = totalStudents;
    document.getElementById("stat-depts").innerText = uniqueDepts;

    // Calculate today's attendance rate based on active mock status
    const presentCount = students.filter(s => s.status === "Present").length;
    const rate = totalStudents > 0 ? ((presentCount / totalStudents) * 100).toFixed(1) : 0;
    document.getElementById("stat-attendance-rate").innerText = `${rate}%`;
}

// 3. Students Directory Management
function renderStudentsList() {
    const tableBody = document.getElementById("students-table-body");
    const searchInput = document.getElementById("student-search");
    const deptFilter = document.getElementById("student-dept-filter");

    const query = searchInput.value.toLowerCase();
    const selectedDept = deptFilter.value;

    const filtered = students.filter(student => {
        const matchesSearch = student.name.toLowerCase().includes(query) || student.rollNo.toLowerCase().includes(query);
        const matchesDept = selectedDept === "ALL" || student.dept === selectedDept;
        return matchesSearch && matchesDept;
    });

    tableBody.innerHTML = "";

    if (filtered.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-secondary);">No student records found matching the filters.</td></tr>`;
        return;
    }

    filtered.forEach(s => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td><strong>${s.rollNo}</strong></td>
            <td>${s.name}</td>
            <td><span class="badge badge-success" style="background-color: rgba(59, 130, 246, 0.15); color: var(--secondary-color);">${s.dept}</span></td>
            <td>${s.year} - ${s.section}</td>
            <td>${s.email}</td>
            <td>${s.phone}</td>
            <td>
                <button class="btn btn-danger" style="padding: 0.25rem 0.5rem; font-size: 0.75rem;" onclick="deleteStudent('${s.rollNo}')">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

window.deleteStudent = function(rollNo) {
    if (confirm(`Are you sure you want to delete student with Roll No ${rollNo}?`)) {
        students = students.filter(s => s.rollNo !== rollNo);
        showToast(`Student ${rollNo} removed successfully.`, "success");
        renderStudentsList();
        updateDashboardStats();
    }
}

// 4. Attendance Roster
function setupAttendanceRoster() {
    const deptSelect = document.getElementById("roster-dept");
    const yearSelect = document.getElementById("roster-year");
    const secSelect = document.getElementById("roster-section");
    const rosterBody = document.getElementById("roster-table-body");

    function renderRoster() {
        const dept = deptSelect.value;
        const year = yearSelect.value;
        const sec = secSelect.value;

        const filtered = students.filter(s => s.dept === dept && s.year === year && s.section === sec);

        rosterBody.innerHTML = "";

        if (filtered.length === 0) {
            rosterBody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-secondary);">No students registered in ${dept} - ${year} Year (Sec ${sec}). Add students to start.</td></tr>`;
            return;
        }

        filtered.forEach(s => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td><strong>${s.rollNo}</strong></td>
                <td>${s.name}</td>
                <td>
                    <div class="attendance-toggle">
                        <button type="button" class="toggle-btn present-btn ${s.status === 'Present' ? 'active' : ''}" onclick="toggleStatus('${s.rollNo}', 'Present', this)">Present</button>
                        <button type="button" class="toggle-btn absent-btn ${s.status === 'Absent' ? 'active' : ''}" onclick="toggleStatus('${s.rollNo}', 'Absent', this)">Absent</button>
                    </div>
                </td>
            `;
            rosterBody.appendChild(row);
        });
    }

    // Attach listeners
    [deptSelect, yearSelect, secSelect].forEach(select => {
        select.removeEventListener("change", renderRoster);
        select.addEventListener("change", renderRoster);
    });

    renderRoster();
}

window.toggleStatus = function(rollNo, status, btn) {
    const student = students.find(s => s.rollNo === rollNo);
    if (student) {
        student.status = status;
        
        // Visual toggle update
        const parent = btn.parentElement;
        parent.querySelectorAll(".toggle-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
    }
}

window.saveAttendance = function() {
    const dept = document.getElementById("roster-dept").value;
    const year = document.getElementById("roster-year").value;
    const sec = document.getElementById("roster-section").value;
    const subject = document.getElementById("roster-subject").value;
    const period = document.getElementById("roster-period").value;

    const classSize = students.filter(s => s.dept === dept && s.year === year && s.section === sec).length;

    if (classSize === 0) {
        showToast("Cannot save empty attendance roster.", "error");
        return;
    }

    // Update historical attendance rates slightly for simulation realism
    students.forEach(s => {
        if (s.dept === dept && s.year === year && s.section === sec) {
            if (s.status === 'Present' && s.attendance < 100) {
                s.attendance = Math.min(100, s.attendance + 1);
            } else if (s.status === 'Absent' && s.attendance > 0) {
                s.attendance = Math.max(0, s.attendance - 2);
            }
        }
    });

    showToast(`Saved attendance for ${dept} - ${year} (Sec ${sec}) - Period ${period} [${subject}].`, "success");
    updateDashboardStats();
}

// 5. Reports & Analytics Page
function setupReportsAndAnalytics() {
    // Render report table
    const reportBody = document.getElementById("report-table-body");
    reportBody.innerHTML = "";

    students.forEach(s => {
        const isEligible = s.attendance >= 75;
        const row = document.createElement("tr");
        row.innerHTML = `
            <td><strong>${s.rollNo}</strong></td>
            <td>${s.name}</td>
            <td>${s.dept} - ${s.year} (${s.section})</td>
            <td>
                <span class="badge ${isEligible ? 'badge-success' : 'badge-danger'}">${s.attendance}%</span>
            </td>
            <td>
                <span class="badge ${isEligible ? 'badge-success' : 'badge-danger'}">
                    ${isEligible ? 'ELIGIBLE' : 'SHORTAGE'}
                </span>
            </td>
        `;
        reportBody.appendChild(row);
    });

    // Render Simulated Department Analytics Chart
    const deptStats = {};
    students.forEach(s => {
        if (!deptStats[s.dept]) {
            deptStats[s.dept] = { total: 0, present: 0 };
        }
        deptStats[s.dept].total++;
        if (s.status === "Present") {
            deptStats[s.dept].present++;
        }
    });

    const chartContainer = document.getElementById("analytics-chart");
    chartContainer.innerHTML = "";

    Object.keys(deptStats).forEach(dept => {
        const stats = deptStats[dept];
        const pct = ((stats.present / stats.total) * 100).toFixed(0);
        
        const wrapper = document.createElement("div");
        wrapper.className = "chart-bar-wrapper";
        wrapper.innerHTML = `
            <div class="chart-bar primary" data-value="${pct}%" style="height: ${pct}%;"></div>
            <div class="chart-label">${dept}</div>
        `;
        chartContainer.appendChild(wrapper);
    });
}

window.exportPDF = function() {
    showToast("Generating PDF Report. Downloading report-summary.pdf...", "success");
    // Simulated download trigger
    setTimeout(() => {
        alert("Simulated PDF Download: Report containing attendance details for " + students.length + " students exported successfully.");
    }, 500);
}

window.exportExcel = function() {
    showToast("Generating Excel Sheet. Downloading report-data.xlsx...", "success");
    // Simulated download trigger
    setTimeout(() => {
        alert("Simulated Excel Download: Student details and historical attendance logs compiled into Excel workbook.");
    }, 500);
}

// 6. Add Student Wizard
function setupAddStudent() {
    const modal = document.getElementById("add-student-modal");
    const openBtn = document.getElementById("btn-open-add-student");
    const closeBtn = document.getElementById("btn-close-modal");
    const form = document.getElementById("add-student-form");

    if (openBtn) {
        openBtn.onclick = () => modal.style.display = "flex";
    }
    if (closeBtn) {
        closeBtn.onclick = () => modal.style.display = "none";
    }

    window.onclick = (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    }

    form.onsubmit = (e) => {
        e.preventDefault();
        const rollNo = document.getElementById("add-roll").value;
        const name = document.getElementById("add-name").value;
        const email = document.getElementById("add-email").value;
        const phone = document.getElementById("add-phone").value;
        const dept = document.getElementById("add-dept").value;
        const year = document.getElementById("add-year").value;
        const sec = document.getElementById("add-section").value;

        // Check unique roll no
        if (students.some(s => s.rollNo.toUpperCase() === rollNo.toUpperCase())) {
            showToast("Roll Number already exists!", "error");
            return;
        }

        students.push({
            rollNo: rollNo.toUpperCase(),
            name,
            email,
            phone,
            dept,
            year,
            section: sec,
            attendance: 100, // Starts fresh at 100%
            status: "Present"
        });

        showToast(`Student ${name} added successfully!`, "success");
        form.reset();
        modal.style.display = "none";
        renderStudentsList();
        updateDashboardStats();
    };
}

// 7. Clipboard copy assistant
function setupCopyButtons() {
    const copyBtns = document.querySelectorAll(".copy-btn");
    copyBtns.forEach(btn => {
        btn.onclick = () => {
            const pre = btn.nextElementSibling;
            const code = pre.querySelector("code");
            navigator.clipboard.writeText(code.innerText.trim()).then(() => {
                const originalText = btn.innerText;
                btn.innerText = "Copied!";
                setTimeout(() => btn.innerText = originalText, 1500);
                showToast("Command copied to clipboard!");
            });
        };
    });
}
