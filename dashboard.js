const API_URL = "https://phi-lab-server.vercel.app/api/v1/lab/issues";
let allIssues = [];

async function loadIssues() {
  try {
    const res = await fetch(API_URL);
    const result = await res.json();
    
    // API থেকে ডেটা 
    allIssues = result.data || result;
    
    updateUI(allIssues.length);
    displayIssues(allIssues);
  } catch (err) {
    console.log("API Error:", err);
  }
}

function updateUI(count) {
  const countElement = document.getElementById("issueCount");
  if (countElement) {
    countElement.innerText = count;
  }
}

function displayIssues(issues) {
  const container = document.getElementById("issuesContainer");
  container.innerHTML = "";

  issues.forEach(issue => {

    // লজিক
    const priority = issue.priority ? issue.priority.toUpperCase() : "LOW";

    let borderColor = "";
    let badgeColor = "";
    let iconImage = "";

    // labels section

    if (priority === "HIGH") {
      borderColor = "border-green-500";
      badgeColor = "bg-red-100 text-red-500";
      iconImage = "Open-Status copy.png";
    } 

    else if (priority === "MEDIUM") {
      borderColor = "border-green-500";
      badgeColor = "bg-yellow-100 text-yellow-600";
      iconImage = "Open-Status copy.png";
    } 

    else {
      borderColor = "border-purple-400";
      badgeColor = "bg-purple-100 text-purple-600";
      iconImage = "Closed- Status .png";
    }

    const date = issue.createdAt 
      ? new Date(issue.createdAt).toLocaleDateString('en-GB') 
      : "1/15/2024";

    const card = document.createElement("div");
    card.className = `bg-white rounded-lg shadow border-t-4 ${borderColor} p-5 cursor-pointer hover:shadow-lg transition-all`;
    
    card.onclick = () => openModal(issue);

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
          <span class="flex items-center gap-1 text-[10px] px-3 py-1 rounded-full border border-red-100 text-red-400 bg-red-50 uppercase font-bold">
            ${label}
          </span>
        `).join('') : ''}
      </div>

      <div class="text-[11px] text-gray-400 border-t pt-2 mt-2">
        <span class="block">#${issue.id || 1} by ${issue.author || "user"}</span>
        <span class="block mt-1">${date}</span>
      </div>
    `;
    container.appendChild(card);
  });
}

// ফাংশন সেটআপ

function openModal(issue) {
  const modal = document.getElementById("issueModal");
  const modalContent = document.getElementById("modalContent");
  const date = issue.createdAt ? new Date(issue.createdAt).toLocaleDateString('en-GB') : "1/15/2024";
  
  modalContent.innerHTML = `
    <h2 class="text-2xl font-bold mb-2">
        ${issue.title}
    </h2>

    <div class="flex items-center gap-3 mb-4">
      <span class="bg-green-500 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase">Opened</span>
      <span class="text-gray-400 text-xs">Opened by <span class="text-gray-700 font-medium">${issue.author}</span> • ${date}</span>
    </div>

    <div class="flex gap-2 mb-6">
      ${issue.labels ? issue.labels.map(l => `<span class="bg-red-50 text-red-500 border border-red-100 px-3 py-1 rounded-full text-[10px] font-bold uppercase">${l}</span>`).join('') : ''}
    </div>

    <p class="text-gray-600 text-sm mb-8">
        ${issue.description}
    </p>
    <div class="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
      <div>
        <p class="text-xs text-gray-400 uppercase font-bold mb-1">Assignee:</p>
        <p class="text-sm font-semibold">${issue.assignee || 'Unassigned'}</p>
      </div>

      <div>
        <p class="text-xs text-gray-400 uppercase font-bold mb-1">Priority:</p>
        <span class="bg-red-500 text-white px-3 py-0.5 rounded text-xs font-bold uppercase">${issue.priority}</span>
      </div>
    </div>
  `;
  modal.classList.remove("hidden");
}

function closeModal() {
  document.getElementById("issueModal").classList.add("hidden");
}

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

  const filtered = type === "all" ? allIssues : allIssues.filter(i => i.status?.toLowerCase() === type);
  updateUI(filtered.length);
  displayIssues(filtered);
}

document.getElementById("searchInput").addEventListener("input", function(){
  const text = this.value.toLowerCase();
  const filtered = allIssues.filter(i => 
    i.title?.toLowerCase().includes(text) || 
    i.description?.toLowerCase().includes(text)
  );
  updateUI(filtered.length);
  displayIssues(filtered);
});

loadIssues();