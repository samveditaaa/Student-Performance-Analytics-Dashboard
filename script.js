const students = [
    { name: "Aarav Sharma", math: 85, science: 90, english: 88, attendance: 95 },
    { name: "Priya Singh", math: 78, science: 82, english: 80, attendance: 90 },
    { name: "Rahul Das", math: 65, science: 70, english: 68, attendance: 85 },
    { name: "Sneha Roy", math: 92, science: 88, english: 94, attendance: 97 },
    { name: "Rohan Gupta", math: 55, science: 60, english: 58, attendance: 75 },
    { name: "Ananya Bose", math: 88, science: 91, english: 86, attendance: 94 },
    { name: "Vikram Patel", math: 42, science: 50, english: 45, attendance: 70 },
    { name: "Kavya Verma", math: 35, science: 40, english: 38, attendance: 65 }
];

function calculateAverage(student) {
    return (student.math + student.science + student.english) / 3;
}

function getPerformance(average) {
    if (average >= 80) return "excellent";
    if (average >= 60) return "good";
    if (average >= 40) return "average";
    return "poor";
}

function getPerformanceText(performance) {
    if (performance === "excellent") return "Excellent";
    if (performance === "good") return "Good";
    if (performance === "average") return "Average";
    return "Needs Improvement";
}

function displayStudents(list) {
    const table = document.getElementById("studentTable");
    table.replaceChildren();
    if (!list.length) {
        const cell = table.insertRow().insertCell();
        cell.colSpan = 7;
        cell.textContent = "No matching students found.";
        return;
    }
    list.forEach(student => {
        const average = calculateAverage(student);
        const performance = getPerformance(average);
        const row = table.insertRow();
        [student.name, student.math, student.science, student.english,
            average.toFixed(1) + "%", student.attendance + "%"].forEach(value => {
            row.insertCell().textContent = value;
        });
        const badge = document.createElement("span");
        badge.className = "badge " + performance;
        badge.textContent = getPerformanceText(performance);
        row.insertCell().appendChild(badge);
    });
}

function mean(list, getter) {
    return list.length ? list.reduce((sum, item) => sum + getter(item), 0) / list.length : 0;
}

function updateStatistics(list) {
    document.getElementById("totalStudents").textContent = list.length;
    document.getElementById("averageMarks").textContent = list.length ? mean(list, calculateAverage).toFixed(1) + "%" : "—";
    document.getElementById("averageAttendance").textContent = list.length ? mean(list, s => s.attendance).toFixed(1) + "%" : "—";
    const top = list.reduce((best, s) => !best || calculateAverage(s) > calculateAverage(best) ? s : best, null);
    document.getElementById("topStudent").textContent = top ? top.name : "—";
}

let performanceChart, subjectChart;
function updateCharts(list) {
    if (typeof Chart === "undefined") return;
    const labels = list.map(s => s.name);
    const marks = list.map(calculateAverage);
    const subjects = ["math", "science", "english"].map(key => mean(list, s => s[key]));
    if (!performanceChart) {
        performanceChart = new Chart(document.getElementById("performanceChart"), {
            type: "bar",
            data: { labels, datasets: [{ label: "Average marks (%)", data: marks, backgroundColor: "#6366f1" }] },
            options: { scales: { y: { beginAtZero: true, max: 100 } } }
        });
        subjectChart = new Chart(document.getElementById("subjectChart"), {
            type: "bar",
            data: { labels: ["Mathematics", "Science", "English"], datasets: [{ label: "Average marks (%)", data: subjects, backgroundColor: ["#6366f1", "#0d9488", "#d97706"] }] },
            options: { scales: { y: { beginAtZero: true, max: 100 } } }
        });
    } else {
        performanceChart.data.labels = labels;
        performanceChart.data.datasets[0].data = marks;
        subjectChart.data.datasets[0].data = subjects;
        performanceChart.update();
        subjectChart.update();
    }
}

function refreshDashboard() {
    const query = document.getElementById("searchInput").value.trim().toLowerCase();
    const filter = document.getElementById("performanceFilter").value;
    const sort = document.getElementById("sortSelect").value;
    const list = students.filter(s => s.name.toLowerCase().includes(query) &&
        (filter === "all" || getPerformance(calculateAverage(s)) === filter));
    if (sort === "marksHigh") list.sort((a,b) => calculateAverage(b) - calculateAverage(a));
    if (sort === "marksLow") list.sort((a,b) => calculateAverage(a) - calculateAverage(b));
    if (sort === "attendanceHigh") list.sort((a,b) => b.attendance - a.attendance);
    displayStudents(list);
    updateStatistics(list);
    updateCharts(list);
}
document.getElementById("searchInput").addEventListener("input", refreshDashboard);
document.getElementById("performanceFilter").addEventListener("change", refreshDashboard);
document.getElementById("sortSelect").addEventListener("change", refreshDashboard);
refreshDashboard();
