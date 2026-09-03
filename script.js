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

function displayStudents(studentList) {
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    studentList.forEach(student => {
        const average = calculateAverage(student);
        const performance = getPerformance(average);

        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.math}</td>
                <td>${student.science}</td>
                <td>${student.english}</td>
                <td>${average.toFixed(1)}%</td>
                <td>${student.attendance}%</td>
                <td>
                    <span class="badge ${performance}">
                        ${getPerformanceText(performance)}
                    </span>
                </td>
            </tr>
        `;
    });
}

function updateStatistics() {
    document.getElementById("totalStudents").textContent = students.length;

    const averageMarks =
        students.reduce((sum, student) =>
            sum + calculateAverage(student), 0) / students.length;

    document.getElementById("averageMarks").textContent =
        averageMarks.toFixed(1) + "%";

    const averageAttendance =
        students.reduce((sum, student) =>
            sum + student.attendance, 0) / students.length;

    document.getElementById("averageAttendance").textContent =
        averageAttendance.toFixed(1) + "%";

    const topStudent = students.reduce((top, student) =>
        calculateAverage(student) > calculateAverage(top)
            ? student
            : top
    );

    document.getElementById("topStudent").textContent =
        topStudent.name;
}

/* Search */
document.getElementById("searchInput").addEventListener("input", function () {
    const searchValue = this.value.toLowerCase();

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchValue)
    );

    displayStudents(filteredStudents);
});

/* Performance Filter */
document.getElementById("performanceFilter").addEventListener("change", function () {
    const value = this.value;

    if (value === "all") {
        displayStudents(students);
        return;
    }

    const filteredStudents = students.filter(student =>
        getPerformance(calculateAverage(student)) === value
    );

    displayStudents(filteredStudents);
});

/* Sorting */
document.getElementById("sortSelect").addEventListener("change", function () {
    const value = this.value;
    let sortedStudents = [...students];

    if (value === "marksHigh") {
        sortedStudents.sort((a, b) =>
            calculateAverage(b) - calculateAverage(a)
        );
    }

    if (value === "marksLow") {
        sortedStudents.sort((a, b) =>
            calculateAverage(a) - calculateAverage(b)
        );
    }

    if (value === "attendanceHigh") {
        sortedStudents.sort((a, b) =>
            b.attendance - a.attendance
        );
    }

    displayStudents(sortedStudents);
});

/* Charts */
function createCharts() {

    const studentNames = students.map(student => student.name);
    const studentAverages = students.map(student =>
        calculateAverage(student)
    );

    new Chart(document.getElementById("performanceChart"), {
        type: "bar",
        data: {
            labels: studentNames,
            datasets: [{
                label: "Average Marks",
                data: studentAverages
            }]
        }
    });

    const mathAverage =
        students.reduce((sum, student) => sum + student.math, 0) /
        students.length;

    const scienceAverage =
        students.reduce((sum, student) => sum + student.science, 0) /
        students.length;

    const englishAverage =
        students.reduce((sum, student) => sum + student.english, 0) /
        students.length;

    new Chart(document.getElementById("subjectChart"), {
        type: "pie",
        data: {
            labels: ["Mathematics", "Science", "English"],
            datasets: [{
                data: [
                    mathAverage,
                    scienceAverage,
                    englishAverage
                ]
            }]
        }
    });
}

/* Initial Load */
displayStudents(students);
updateStatistics();
createCharts();
