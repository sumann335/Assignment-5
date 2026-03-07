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

// API থেকে ডেটা লোড করা
async function loadIssues() {
  try {
    const res = await fetch(API_URL);
    const result = await res.json();
    allIssues = result.data || result;
    updateUI(allIssues.length);
    displayIssues(allIssues);
  } catch (err) {
    console.log("API Error:", err);
  }
}

// সংখ্যা আপডেট করার ফাংশন
function updateUI(count) {
  document.getElementById("issueCount").innerText = count;
}

// কার্ড প্রদর্শন করার ফাংশন
function displayIssues(issues) {
  const container = document.getElementById("issuesContainer");
  container.innerHTML = "";

  issues.forEach(issue => {
    const priority = issue.priority ? issue.priority.toUpperCase() : "LOW";
    
    // কালার এবং আইকন লজিক
    let borderColor = priority === "HIGH" ? "border-red-400" : (priority === "MEDIUM" ? "border-yellow-400" : "border-purple-400");
    let badgeColor = priority === "HIGH" ? "bg-red-100 text-red-500" : (priority === "MEDIUM" ? "bg-yellow-100 text-yellow-600" : "bg-purple-100 text-purple-600");
    let iconImage = priority === "LOW" ? "Closed- Status .png" : "Open-Status copy.png";

    const card = document.createElement("div");
    card.className = `bg-white rounded-lg shadow border-t-4 ${borderColor} p-5 cursor-pointer hover:shadow-lg transition-all`;
    
    // কার্ডে ক্লিক করলে মডাল ওপেন হবে
    card.onclick = () => openModal(issue);

    card.innerHTML = `
      <div class="flex justify-between items-start mb-2">
        <img src="${iconImage}" class="w-6 h-6">
        <span class="text-xs px-3 py-1 rounded-full ${badgeColor} font-bold">${priority}</span>
      </div>
      <h3 class="font-semibold mb-2">${issue.title}</h3>
      <p class="text-gray-500 text-sm mb-3 line-clamp-2">${issue.description}</p>
      <div class="flex flex-wrap gap-2 mb-3">
        ${issue.labels ? issue.labels.map(l => `<span class="text-[10px] px-2 py-1 rounded border border-gray-200 text-gray-500 uppercase font-bold">${l}</span>`).join('') : ''}
      </div>
      <div class="text-xs text-gray-400 border-t pt-2">#${issue.id} by ${issue.author}</div>
    `;
    container.appendChild(card);
  });
}

// মডাল ওপেন করার ফাংশন
function openModal(issue) {
  const modal = document.getElementById("issueModal");
  const modalContent = document.getElementById("modalContent");
  
  modalContent.innerHTML = `
    <h2 class="text-xl md:text-2xl font-bold text-gray-800 mb-2">${issue.title}</h2>
    <div class="flex flex-wrap items-center gap-3 mb-4 text-sm">
      <span class="bg-green-500 text-white px-3 py-0.5 rounded-full text-[10px] font-bold uppercase">Opened</span>
      <span class="text-gray-400 font-medium">${issue.author} opened this issue on ${new Date(issue.createdAt).toLocaleDateString()}</span>
    </div>
    <div class="flex gap-2 mb-6">
      ${issue.labels ? issue.labels.map(l => `<span class="bg-red-50 text-red-400 border border-red-100 px-2 py-0.5 rounded text-[10px] font-bold uppercase">${l}</span>`).join('') : ''}
    </div>
    <p class="text-gray-600 mb-8 leading-relaxed text-sm md:text-base">${issue.description}</p>
    <div class="grid grid-cols-2 gap-4 p-5 bg-gray-50 rounded-xl border border-gray-100">
      <div>
        <p class="text-[10px] text-gray-400 uppercase font-black mb-1">Assignee</p>
        <p class="font-bold text-gray-800">${issue.assignee || 'Not Assigned'}</p>
      </div>
      <div>
        <p class="text-[10px] text-gray-400 uppercase font-black mb-1">Priority</p>
        <span class="bg-red-500 text-white px-4 py-0.5 rounded text-[10px] font-bold uppercase">${issue.priority}</span>
      </div>
    </div>
  `;
  modal.classList.remove("hidden");
}

// মডাল বন্ধ করার ফাংশন
function closeModal() {
  document.getElementById("issueModal").classList.add("hidden");
}

// ফিল্টার করার ফাংশন
function filterIssues(type) {
  const buttons = document.querySelectorAll(".tabBtn");
  buttons.forEach(btn => {
    btn.classList.remove("bg-purple-600", "text-white", "font-bold");
    btn.classList.add("bg-gray-200", "text-black");
  });
  
  const activeBtn = document.getElementById(type === "all" ? "allBtn" : type === "open" ? "openBtn" : "closedBtn");
  if(activeBtn) {
    activeBtn.classList.remove("bg-gray-200", "text-black");
    activeBtn.classList.add("bg-purple-600", "text-white", "font-bold");
  }

  const filtered = type === "all" ? allIssues : allIssues.filter(i => i.status?.toLowerCase() === type);
  updateUI(filtered.length);
  displayIssues(filtered);
}

// সার্চ করার ফাংশন
document.getElementById("searchInput").addEventListener("input", function(){
  const text = this.value.toLowerCase();
  const filtered = allIssues.filter(i => 
    i.title?.toLowerCase().includes(text) || 
    i.description?.toLowerCase().includes(text)
  );
  updateUI(filtered.length);
  displayIssues(filtered);
});

// শুরুর ডেটা লোড
loadIssues();