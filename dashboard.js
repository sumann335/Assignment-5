// const API_URL = "https://phi-lab-server.vercel.app/api/v1/lab/issues";

// let allIssues = [];

// async function loadIssues() {

//   try {

//     const res = await fetch(API_URL);
//     const result = await res.json();

//     allIssues = result.data || result;

//     document.getElementById("issueCount").innerText = allIssues.length;

//     displayIssues(allIssues);

//   } catch (err) {

//     console.log("API Error:", err);

//   }

// }



// function displayIssues(issues) {

//   const container = document.getElementById("issuesContainer");

//   container.innerHTML = "";

//   issues.forEach(issue => {

//     const priority = issue.priority ? issue.priority.toUpperCase() : "LOW";

//     let borderColor = "";
//     let badgeColor = "";
//     let iconImage = "";



//     if (priority === "HIGH") {

//       borderColor = "border-red-400";
//       badgeColor = "bg-red-100 text-red-500";
//       iconImage = "ring.png";

//     }

//     else if (priority === "MEDIUM") {

//       borderColor = "border-yellow-400";
//       badgeColor = "bg-yellow-100 text-yellow-600";
//       iconImage = "ring.png";

//     }

//     else {

//       borderColor = "border-purple-400";
//       badgeColor = "bg-gray-200 text-gray-600";
//       iconImage = "tick.png";

//     }



//     const date = issue.createdAt
//       ? new Date(issue.createdAt).toLocaleDateString()
//       : "";



//     const card = document.createElement("div");

//     card.className = `bg-white rounded-lg shadow border-t-4 ${borderColor} p-5`;



//     card.innerHTML = `

// <div class="flex justify-between items-start mb-2">

// <div>

// <img src="Open-Status copy.png" class="w-6 h-6">

// </div>





// <span class="text-xs px-3 py-1 rounded-full ${badgeColor}">
// ${priority}
// </span>

// </div>



// <h3 class="font-semibold mb-2">
// ${issue.title || ""}
// </h3>



// <p class="text-gray-500 text-sm mb-3">
// ${issue.description || ""}
// </p>



// <div class="flex gap-2 mb-3">

// <span class="flex items-center gap-1 text-xs px-2 py-1 rounded border border-red-300 text-red-500 bg-red-50">

// <img src="bug.png" class="w-3 h-3">

// BUG

// </span>



// <span class="flex items-center gap-1 text-xs px-2 py-1 rounded border border-yellow-400 text-yellow-600 bg-yellow-50">

// <img src="help.png" class="w-3 h-3">

// HELP WANTED

// </span>

// </div>



// <div class="text-xs text-gray-400 border-t pt-2">

// #1 by ${issue.author || "john_doe"}

// <br>

// ${date}

// </div>

// `;

//     container.appendChild(card);

//   });

// }



// function filterIssues(type) {

//   const buttons = document.querySelectorAll(".tabBtn");

//   buttons.forEach(btn => {

//     btn.classList.remove("bg-purple-600","text-white","font-bold");

//     btn.classList.add("bg-gray-200");

//   });


//   const activeBtn =
//     type === "all" ? "allBtn" :
//     type === "open" ? "openBtn" :
//     "closedBtn";


//   const btn = document.getElementById(activeBtn);

//   btn.classList.remove("bg-gray-200");

//   btn.classList.add("bg-purple-600","text-white","font-bold");


//   if (type === "all") {

//     displayIssues(allIssues);
//     return;

//   }


//   const filtered = allIssues.filter(issue =>
//     issue.status?.toLowerCase() === type
//   );

//   displayIssues(filtered);

// }



// document
// .getElementById("searchInput")
// .addEventListener("input", function(){

// const text = this.value.toLowerCase();

// const filtered = allIssues.filter(issue =>
// issue.title?.toLowerCase().includes(text)
// );

// displayIssues(filtered);

// });


// loadIssues();













const API_URL = "https://phi-lab-server.vercel.app/api/v1/lab/issues";
let allIssues = [];

async function loadIssues() {
  try {
    const res = await fetch(API_URL);
    const result = await res.json();
    
    // API থেকে ডেটা নেওয়া (result.data তে অরিজিনাল লিস্ট থাকে)
    allIssues = result.data || result;
    
    document.getElementById("issueCount").innerText = allIssues.length;
    displayIssues(allIssues);
  } catch (err) {
    console.log("API Error:", err);
  }
}

function displayIssues(issues) {
  const container = document.getElementById("issuesContainer");
  container.innerHTML = "";

  issues.forEach(issue => {
    // Priority চেক (API তে high, medium, low থাকে তাই uppercase করে নেওয়া হয়েছে)
    const priority = issue.priority ? issue.priority.toUpperCase() : "LOW";

    let borderColor = "";
    let badgeColor = "";
    let iconImage = "";

    // --- আপনার চাহিদা অনুযায়ী লজিক ---
    if (priority === "HIGH") {
      borderColor = "border-red-400";
      badgeColor = "bg-red-100 text-red-500";
      iconImage = "Open-Status copy.png"; // হাই হলে সবুজ রিং
    } 
    else if (priority === "MEDIUM") {
      borderColor = "border-yellow-400";
      badgeColor = "bg-yellow-100 text-yellow-600";
      iconImage = "Open-Status copy.png"; // মিডিয়াম হলেও সবুজ রিং
    } 
    else {
      // LOW এর জন্য
      borderColor = "border-purple-400";
      badgeColor = "bg-purple-100 text-purple-600";
      iconImage = "Closed- Status .png"; // লো হলে টিক চিহ্ন
    }

    const date = issue.createdAt
      ? new Date(issue.createdAt).toLocaleDateString()
      : "";

    const card = document.createElement("div");
    card.className = `bg-white rounded-lg shadow border-t-4 ${borderColor} p-5`;

    card.innerHTML = `
      <div class="flex justify-between items-start mb-2">
        <div>
          <img src="${iconImage}" class="w-6 h-6" alt="Status Icon">
        </div>
        <span class="text-xs px-3 py-1 rounded-full ${badgeColor} font-bold">
          ${priority}
        </span>
      </div>

      <h3 class="font-semibold mb-2">
        ${issue.title || "No Title"}
      </h3>

      <p class="text-gray-500 text-sm mb-3">
        ${issue.description || ""}
      </p>

      <div class="flex flex-wrap gap-2 mb-3">
        ${issue.labels ? issue.labels.map(label => `
          <span class="flex items-center gap-1 text-[10px] px-2 py-1 rounded border border-gray-300 text-gray-600 bg-gray-50 uppercase font-medium">
            ${label}
          </span>
        `).join('') : ''}
      </div>

      <div class="text-xs text-gray-400 border-t pt-2">
        #${issue.id || 1} by ${issue.author || "user"}
        <br>
        ${date}
      </div>
    `;
    container.appendChild(card);
  });
}

// ফিল্টার ফাংশন (All, Open, Closed এর জন্য)
function filterIssues(type) {
  const buttons = document.querySelectorAll(".tabBtn");
  buttons.forEach(btn => {
    btn.classList.remove("bg-purple-600","text-white","font-bold");
    btn.classList.add("bg-gray-200");
  });

  const activeBtn = type === "all" ? "allBtn" : type === "open" ? "openBtn" : "closedBtn";
  const btn = document.getElementById(activeBtn);
  if(btn) {
      btn.classList.remove("bg-gray-200");
      btn.classList.add("bg-purple-600","text-white","font-bold");
  }

  if (type === "all") {
    displayIssues(allIssues);
    return;
  }

  const filtered = allIssues.filter(issue => issue.status?.toLowerCase() === type);
  displayIssues(filtered);
}

// সার্চ ফাংশন
document.getElementById("searchInput").addEventListener("input", function(){
  const text = this.value.toLowerCase();
  const filtered = allIssues.filter(issue => 
    issue.title?.toLowerCase().includes(text) || 
    issue.description?.toLowerCase().includes(text)
  );
  displayIssues(filtered);
});

// পেজ লোড হলে কল হবে
loadIssues();