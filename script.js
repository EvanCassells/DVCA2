const grades = {
    1: {
        1: [["Computer Architecture", "C+"], ["Discrete Maths 1", "C"], ["Critical Skills", "D"], ["Business & Information Systems", "C"], ["Visual Design & UX", "B"], ["Software Development 1", "C"]],
        2: [["Social Media Communications", "B"], ["Database Fundamentals", "C+"], ["Operating Systems fundamentals", "C+"], ["Statistics", "C"], ["Software Development 2", "B-"], ["Systems Analysis", "C"]]
    },
    2: {
        1: [["Advanced Database Technologies", "B"], ["Network Fundamentals", "B-"], ["Discrete Maths 2", "B+"], ["Client Side Web Development", "C+"], ["Software Quality Assurance", "C"], ["Software Development 3", "C+"]],
        2: [["Management Science", "C"], ["Routing & Switching Essentials", "B"], ["Information Security", "B+"], ["Software Development 4", "B-"], ["Project", "C+"], ["Database Admin & Analysis", "C+"]]
    },
    3: {
        1: [["Server Side Web Development", "C-"], ["Big Data Technologies", "B-"], ["Data Structures and Algorithms", "A"], ["Operating Systems", "B-"], ["Digital Transformation", "B"]],
        2: [["Experiential Learning", "Completed"]]
    }
};

const yearSelect = document.getElementById("yearSelect");
const semSelect = document.getElementById("semSelect");

function showGrades() {
    const rows = grades[yearSelect.value][semSelect.value];
    document.getElementById("gradesBody").innerHTML = rows
        .map(([module, grade]) => `<tr><td>${module}</td><td>${grade}</td></tr>`)
        .join("");
}

yearSelect.addEventListener("change", showGrades);
semSelect.addEventListener("change", showGrades);

showGrades();