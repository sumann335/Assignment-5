const API_URL = "https://phi-lab-server.vercel.app/api/v1/lab/issues";
let allIssues = [];

async function loadIssues() {
  try {
    await new Promise(r => setTimeout(r, 500));
    const res = await fetch(API_URL);
    const result = await res.json();
    allIssues = result.data || result;
    
    updateUI(allIssues.length);
    displayIssues(allIssues);
  } catch (err) {
    console.error("Fetch Error:", err);
  }
}

function updateUI(count) {
  const el = document.getElementById("issueCount");
  if (el) el.innerText = count;
}

function displayIssues(issues) {
  const container = document.getElementById("issuesContainer");
  container.innerHTML = "";

  issues.forEach(issue => {
    const priority = (issue.priority || "LOW").toUpperCase();
    const status = (issue.status || "open").toLowerCase();

    let borderColor = status === "open" ? "border-green-500" : "border-[#9333EA]";
    let iconImage = status === "open" ? "Open-Status copy.png" : "Closed- Status .png";
    
    let badgeColor = "";
    if (priority === "HIGH") badgeColor = "bg-red-100 text-red-500";
    else if (priority === "MEDIUM") badgeColor = "bg-yellow-100 text-yellow-600";
    else badgeColor = "bg-purple-100 text-purple-600";

    const date = issue.createdAt ? new Date(issue.createdAt).toLocaleDateString('en-GB') : "1/15/2024";

    const card = document.createElement("div");
    card.className = `bg-white rounded-lg shadow border-t-4 ${borderColor} p-5 cursor-pointer hover:shadow-lg transition-all relative`;
    card.onclick = () => openModal(issue, card);

    card.innerHTML = `
      <div class="flex justify-between items-start mb-2">
        <img src="${iconImage}" class="w-6 h-6" alt="Status">
        <span class="text-xs px-3 py-1 rounded-full ${badgeColor} font-bold">${priority}</span>
      </div>
      
      <h3 class="font-semibold mb-2">${issue.title || "Untitled"}</h3>
      <p class="text-gray-500 text-sm mb-3">${issue.description || ""}</p>

      <div class="flex flex-wrap gap-2 mb-3">
        ${(issue.labels || []).map(label => {
          let c = "border-red-100 text-red-400 bg-red-50";
          const l = label.toLowerCase();
            if (l === "bug") c = "border-red-100 text-red-500 bg-red-50";
            else if (l === "help wanted") c = "border-yellow-100 text-yellow-600 bg-yellow-100";
            else if (l === "enhancement") c = "border-green-100 text-green-600 bg-green-50";
            else if (l === "documentation") c = "border-gray-300 text-gray-700 bg-gray-100";
            return `<span class="text-[10px] px-3 py-1 rounded-full border ${c} uppercase font-bold">${label}</span>`;
        }).join('')}
      </div>

      <div class="text-[11px] text-gray-400 border-t pt-2 mt-2">
        <span>#${issue.id || 1} by ${issue.author || "user"}</span>
        <span class="block mt-1">${date}</span>
      </div>
    `;
    container.appendChild(card);
  });
}

async function openModal(issue, card) {
  const loader = document.createElement("div");
  loader.className = "absolute inset-0 bg-white/60 flex items-center justify-center rounded-lg z-10";
  loader.innerHTML = '<div class="w-6 h-6 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>';
  card.appendChild(loader);

  await new Promise(r => setTimeout(r, 300));
  loader.remove();

  const modal = document.getElementById("issueModal");
  const content = document.getElementById("modalContent");
  const date = issue.createdAt ? new Date(issue.createdAt).toLocaleDateString('en-GB') : "1/15/2024";

  let prioStyle = "background-color: #9333EA; color: white;";
  const p = (issue.priority || "LOW").toUpperCase();
    if (p === "HIGH") prioStyle = "background-color: #ef4444; color: white;";
    else if (p === "MEDIUM") prioStyle = "background-color: #facc15; color: black;";
  
  content.innerHTML = `
    <h2 class="text-2xl font-bold mb-2">${issue.title}</h2>

    <div class="flex items-center gap-3 mb-4">
      <span class="bg-green-500 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase">
        ${issue.status}</span>
      <span class="text-gray-400 text-xs">Opened by 
        ${issue.author} • ${date}</span>
    </div>

    <div class="flex gap-2 mb-6">
      ${(issue.labels || []).map(label => {
        let lc = "bg-red-50 text-red-500 border-red-100";
        const l = label.toLowerCase();
            if (l === "bug") lc = "bg-red-50 text-red-500 border-red-100";
            else if (l === "help wanted") lc = "bg-yellow-100 text-yellow-600 border-yellow-100";
            else if (l === "enhancement") lc = "bg-green-50 text-green-600 border-green-100";
            else if (l === "documentation") lc = "bg-gray-100 text-gray-700 border-gray-300";
            return `<span class="${lc} border px-3 py-1 rounded-full text-[10px] font-bold uppercase">
                ${label}</span>`;
      }).join('')}
    </div>
    <p class="text-gray-600 text-sm mb-8">${issue.description}</p>
    <div class="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
      <div>
        <p class="text-xs text-gray-400 uppercase font-bold mb-1">Assignee</p>
        <p class="text-sm font-semibold">${issue.assignee || 'Unassigned'}</p>
      </div>
      <div>
        <p class="text-xs text-gray-400 uppercase font-bold mb-1">Priority</p>
        <span style="${prioStyle}" class="px-3 py-1 rounded text-xs font-bold uppercase">${issue.priority}</span>
      </div>
    </div>
  `;
  modal.classList.remove("hidden");
}

function closeModal() {
  document.getElementById("issueModal").classList.add("hidden");
}

function filterIssues(type) {
  const btns = document.querySelectorAll(".tabBtn");
  btns.forEach(b => {
    b.classList.remove("bg-purple-600","text-white","font-bold");
    b.classList.add("bg-gray-200");
  });

  const activeId = type === "all" ? "allBtn" : type === "open" ? "openBtn" : "closedBtn";
  const target = document.getElementById(activeId);
  if (target) {
    target.classList.remove("bg-gray-200");
    target.classList.add("bg-purple-600","text-white","font-bold");
  }

  const filtered = type === "all" ? allIssues : allIssues.filter(i => i.status?.toLowerCase() === type);
  updateUI(filtered.length);
  displayIssues(filtered);
}

document.getElementById("searchInput").addEventListener("input", function() {
  const val = this.value.toLowerCase();
  const filtered = allIssues.filter(i => 
    i.title?.toLowerCase().includes(val) || 
    i.description?.toLowerCase().includes(val)
  );
  updateUI(filtered.length);
  displayIssues(filtered);
});

loadIssues();