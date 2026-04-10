// ================= QUIZ =================

function showQuiz() {
    fetch("http://127.0.0.1:8000/get-quiz/")
    .then(res => res.json())
    .then(data => {
        let q = data.quiz[0].questions;
        let i = 0;
        let answers = [];

        function showQ() {
            let container = document.getElementById("content");

            container.innerHTML = `
            <h3>${q[i].question}</h3>
            ${q[i].options.map(opt => `
                <button onclick="selectAnswer('${opt}')">${opt}</button>
            `).join("")}
            <br><br>
            <button onclick="nextQuestion()">Next</button>
            `;

            window.selectAnswer = function(ans) {
                answers[i] = ans;
            }

            window.nextQuestion = function() {
                if (!answers[i]) {
                    alert("Select answer");
                    return;
                }
                i++;
                if (i < q.length) {
                    showQ();
                } else {
                    submitQuiz(answers, q);
                }
            }
        }

        showQ();
    })
    .catch(err => {
        console.log(err);
        alert("Quiz not loading!");
    });
}

// ================= SUBMIT QUIZ =================

function submitQuiz(ans, q) {
    let name = localStorage.getItem("name") || "Student";

    let payload = {
        name: name,
        questions: q.map((x, i) => ({
            selected: ans[i],
            correct: x.answer
        }))
    };

    fetch("http://127.0.0.1:8000/submit-quiz/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("content").innerHTML =
        `<h2>🎉 ${name}, your score: ${data.score}/${q.length}</h2>`;
    });
}

// ================= POLL =================

function loadPoll() {
    fetch("http://127.0.0.1:8000/get-poll/")
    .then(res => res.json())
    .then(data => {
        let p = data.poll[0];

        document.getElementById("content").innerHTML = `
        <h3>${p.question}</h3>
        ${p.options.map(opt => `
            <button onclick="vote('${opt}')">${opt}</button>
        `).join("")}
        `;
    });
}

function vote(opt) {
    alert("You voted: " + opt);
}

// ================= DASHBOARD =================

function openDashboard() {
    window.location = "dashboard.html";
}

// ================= ANALYTICS =================

function loadAnalytics() {
    fetch("http://127.0.0.1:8000/analytics/")
    .then(res => res.json())
    .then(data => {
        document.getElementById("content").innerHTML =
        `<h2>Total Participation: ${data.total_participation}</h2>`;
    });
}
// ================= VIEW RESULTS =================

function viewResults() {
    fetch("http://127.0.0.1:8000/get-results/")
    .then(res => res.json())
    .then(data => {
        console.log(data); // DEBUG

        let output = "";

        if (!data.results || data.results.length === 0) {
            output = "<h3>No results found</h3>";
        } else {
            data.results.forEach(r => {
                output += `<p>${r.name} - Score: ${r.score}/${r.total}</p>`;
            });
        }

        document.getElementById("content").innerHTML = output;
    })
    .catch(err => {
        console.log(err);
        alert("Error loading results");
    });
}