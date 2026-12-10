// Grade Table component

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
        2: [["Experiential Learning On Campus", "Completed"]]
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

// Project Table component

const projects = [
    {
        title: "SoundSync",
        year: "4th Year",
        description: "A music compatibility scoring app",
        skills: ["TypeScript", "React", "APIs"],
        link: "https://github.com/evancassells/SoundSync"
    },
    {
        title: "Forever",
        year: "3rd Year",
        description: "An online E-commerce platform",
        skills: ["JavaScript", "Fullstack Development", "Databases"],
        link: "https://github.com/evancassells/forever"
    },
    {
        title: "Currency Exchange",
        year: "4th Year",
        description: "A currency exchange app using an API",
        skills: ["C#", "APIs", "Blazor"],
        link: "https://evancassells.github.io/CurrencyExchange/"
    },
    {
        title: "Tiles & Floor Store",
        year: "2nd Year",
        description: "An E-commerce store",
        skills: ["Python", "Django", "Stripe"],
        link: "https://github.com/EvanCassells/Tiles-And-Flooring-Store"
    }
];

function showProjects() {
    document.getElementById("projectsBody").innerHTML = projects
        .map(p => `<tr>
            <td>
                <a href="${p.link}" target="_blank" rel="noopener" class="fw-semibold">${p.title}</a>
                <div class="small text-muted">${p.description}</div>
            </td>
            <td><span class="badge bg-secondary">${p.year}</span></td>
            <td>${p.skills.map(s => `<span class="badge text-bg-light border me-1">${s}</span>`).join("")}</td>
        </tr>`)
        .join("");
}

showProjects();

// Experience table component

const experience = [
    {
        module: "AWS",
        description: "I learned the basics of multiple AWS services used commonly in enterprise",
        skills: ["EC2", "S3", "Lambda"],
    },
    {
        module: "Azure",
        description: "I learned the basics of multiple Azure services used commonly in enterprise",
        skills: ["IAM", "Azure VMs"],
    },
    {
        module: "AWS Skillbuilder",
        description: "I learned the basics of Machine Learning, and how to use AI",
        skills: ["AI", "RAG", "Machine Learning"]
    },
    {
        module: "Virtual Machines",
        description: "I learned how to create and configure virtual machines, as well as configure RDP and SSH",
        skills: ["Virtual Machines", "SSH", "VirtualBox", "RDP"]
    },
    {
        module: "Red Hat Linux System Administration",
        description: "I completed a red hat linux course for System Administration",
        skills: ["System Administration", "Linux", "Operating Systems"]
    },
    {
        module: "IBM Skillsbuild",
        description: "I completed multiple IBM skillsbuild courses around proper presentation and communication",
        skills: ["Communication", "Presentation"]
    }
];

function showExperience() {
    document.getElementById("experienceBody").innerHTML = experience
        .map(e => `<tr>
            <td>
                <div>${e.module}</div>
                <div class="small text-muted">${e.description}</div>
            </td>
            <td>${e.skills.map(s => `<span class="badge text-bg-light border me-1">${s}</span>`).join("")}</td>
        </tr>`)
        .join("");
}

showExperience();

// Skills component

const levels = {
    1: { label: "Beginner", colour: "bg-danger" },
    2: { label: "Intermediate", colour: "bg-warning" },
    3: { label: "Advanced", colour: "bg-success" }
};

const skills = {
    languages: [
        { name: "TypeScript", level: 3 },
        { name: "JavaScript", level: 3 },
        { name: "Python", level: 3 },
        { name: "Java", level: 2 },
        { name: "C#", level: 2 },
        { name: "C++", level: 1 },
        { name: "SQL", level: 2 },
        { name: "Bash", level: 1 }
    ],
    frameworks: [
        { name: "React", level: 3 },
        { name: "Django", level: 2 },
        { name: "Blazor", level: 2 },
        { name: "Svelte", level: 1 },
        { name: "Express.js", level: 3 },
        { name: "Next.js", level: 1 }
    ],
    tools: [
        { name: "Git", level: 3 },
        { name: "Linux", level: 2 },
        { name: "AWS", level: 2 },
        { name: "Azure", level: 1 },
        { name: "Docker", level: 2 },
        { name: "SSH/RDP", level: 2 },
        { name: "Virtual Machines", level: 2 }
    ]
};

const skillSelect = document.getElementById("skillSelect");

function showSkills() {
    document.getElementById("skillsBody").innerHTML = skills[skillSelect.value]
        .map(s => {
            const lvl = levels[s.level];
            return `<tr>
                <td>${s.name}</td>
                <td><span class="badge ${lvl.colour}">${lvl.label}</span></td>
            </tr>`;
        })
        .join("");
}

document.addEventListener("change", showSkills);
showSkills();

// Rotating Tagline  

const phrases = ["Software Developer", "Web Designer", "Full Stack Developer"];
const typedText = document.getElementById("typed-text");

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeTagline() {
    const phrase = phrases[phraseIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typedText.textContent = phrase.slice(0, charIndex);

    let delay = deleting ? 50 : 100;

    if (!deleting && charIndex === phrase.length) {
        deleting = true;
        delay = 1500;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 400;
    }

    setTimeout(typeTagline, delay);
}

typeTagline();
