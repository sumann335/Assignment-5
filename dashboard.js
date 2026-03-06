const API_URL = "https://phi-lab-server.vercel.app/api/v1/lab/issues";

let allIssues = [];

async function loadIssues() {

    try {

        const res = await fetch(API_URL);
        const result = await res.json();

        allIssues = result.data || result;

        document.getElementById("issueCount").innerText = allIssues.length;

        displayIssues(allIssues);

    } catch (err) {

        console.error("API Error:", err);

    }

}



function displayIssues(issues) {

    const container = document.getElementById("issuesContainer");

    container.innerHTML = "";

    issues.forEach(issue => {

        const priority = issue.priority?.toUpperCase() || "LOW";

        let borderColor = "";
        let priorityColor = "";

        if (priority === "HIGH") {
            borderColor = "border-red-400";
            priorityColor = "bg-red-100 text-red-500";
        }

        if (priority === "MEDIUM") {
            borderColor = "border-yellow-400";
            priorityColor = "bg-yellow-100 text-yellow-600";
        }

        if (priority === "LOW") {
            borderColor = "border-purple-400";
            priorityColor = "bg-gray-200 text-gray-500";
        }



        const statusColor =
            issue.status === "closed"
            ? "text-purple-500"
            : "text-green-500";



        const createdDate = issue.createdAt
            ? new Date(issue.createdAt).toLocaleDateString()
            : "";



        const card = document.createElement("div");

        card.className = `bg-white rounded-lg shadow border-t-4 ${borderColor} p-5`;



        card.innerHTML = `

        <div class="flex justify-between items-center mb-2">

            <span class="${statusColor} text-sm font-medium">
            ● ${issue.status || "open"}
            </span>

            <span class="text-xs px-3 py-1 rounded-full ${priorityColor}">
            ${priority}
            </span>

        </div>


        <h3 class="font-semibold text-gray-800 mb-2">
        ${issue.title || ""}
        </h3>


        <p class="text-gray-500 text-sm mb-3">
        ${issue.description || ""}
        </p>


        <div class="flex gap-2 mb-3">

            <span class="text-xs px-2 py-1 rounded border border-red-300 text-red-500 bg-red-50">
            BUG
            </span>

            <span class="text-xs px-2 py-1 rounded border border-yellow-300 text-yellow-600 bg-yellow-50">
            HELP WANTED
            </span>

        </div>


        <div class="text-xs text-gray-400 border-t pt-2">

            #1 by ${issue.author || "john_doe"} <br>

            ${createdDate}

        </div>

        `;

        container.appendChild(card);

    });

}



function filterIssues(type) {

    const buttons = document.querySelectorAll(".tabBtn");

    buttons.forEach(btn => {

        btn.classList.remove(
            "bg-purple-600",
            "text-white",
            "font-bold"
        );

        btn.classList.add("bg-gray-200");

    });


    const activeBtn =
        type === "all" ? "allBtn" :
        type === "open" ? "openBtn" :
        "closedBtn";


    const btn = document.getElementById(activeBtn);

    btn.classList.remove("bg-gray-200");

    btn.classList.add(
        "bg-purple-600",
        "text-white",
        "font-bold"
    );


    if (type === "all") {

        displayIssues(allIssues);

        return;

    }


    const filtered = allIssues.filter(issue =>
        issue.status?.toLowerCase() === type
    );

    displayIssues(filtered);

}



document
.getElementById("searchInput")
.addEventListener("input", function () {

    const text = this.value.toLowerCase();

    const filtered = allIssues.filter(issue =>
        issue.title?.toLowerCase().includes(text)
    );

    displayIssues(filtered);

});


loadIssues();