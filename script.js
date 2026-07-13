/* ============================================================
   NOTELAC DATA DEPOSITORY — APP LOGIC (vanilla JS, no deps)
============================================================ */

// ---------- Mock data generation ----------
const FIRST_NAMES = ["Aarav","Vivaan","Aditya","Ishaan","Kabir","Rohan","Arjun","Sai","Krishna","Dev",
  "Ananya","Diya","Ira","Myra","Saanvi","Kavya","Riya","Aditi","Neha","Pooja",
  "Suraj","Rahul","Vikram","Amit","Karan","Sanjay","Nikhil","Varun","Yash","Rajat",
  "Priya","Sneha","Meera","Tanvi","Isha","Ritika","Shreya","Nisha","Deepa","Anjali"];
const LAST_NAMES = ["Sharma","Verma","Iyer","Patel","Reddy","Nair","Gupta","Joshi","Deshmukh","Kulkarni",
  "Mehta","Rao","Menon","Kapoor","Chatterjee","Bose","Pillai","Shetty","Agarwal","Bhatt"];
const CITIES = [
  {city:"Pune", state:"Maharashtra"}, {city:"Mumbai", state:"Maharashtra"},
  {city:"Bangalore", state:"Karnataka"}, {city:"Delhi", state:"Delhi"},
  {city:"Nagpur", state:"Maharashtra"}, {city:"Hyderabad", state:"Telangana"},
  {city:"Ahmedabad", state:"Gujarat"}, {city:"Chennai", state:"Tamil Nadu"},
  {city:"Kolkata", state:"West Bengal"}, {city:"Jaipur", state:"Rajasthan"}
];
const EVENTS = [
  "Pune Marathon 2026","Mumbai Half Marathon","Bangalore 10K Challenge","Delhi Ultra Run",
  "Nagpur City Marathon","Hyderabad Triathlon Series","Ahmedabad Walkathon","Chennai Coastal Run"
];
const CATEGORIES = ["Full Marathon","Half Marathon","10K","5K","Ultra","Walkathon"];
const DISTANCES = ["42.2 km","21.1 km","10 km","5 km","50 km","3 km"];
const TSHIRT = ["XS","S","M","L","XL","XXL"];
const BLOOD = ["A+","A-","B+","B-","O+","O-","AB+","AB-"];
const SOURCES = ["Website","Mobile App","Partner Portal","Walk-in","Referral"];
const TEAMS = ["Deccan Runners","Marathon Warriors","Trail Blazers Pune","Solo Entry","Corporate Cup Squad"];
const COMPANIES = ["Infosys","TCS","Wipro","Bajaj Auto","Persistent Systems","Solo / Individual"];

function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
function pad(n, len){ return String(n).padStart(len,"0"); }
function randomDateIn2026(){
  const day = 1 + Math.floor(Math.random()*180);
  const d = new Date(2026,0,1); d.setDate(d.getDate()+day);
  return d.toISOString().slice(0,10);
}

const FIELD_DEFS = [
  {key:"name", label:"Name"}, {key:"phone", label:"Phone"}, {key:"email", label:"Email"},
  {key:"gender", label:"Gender"}, {key:"dob", label:"DOB"}, {key:"age", label:"Age"},
  {key:"address", label:"Address"}, {key:"city", label:"City"}, {key:"state", label:"State"},
  {key:"country", label:"Country"}, {key:"bib", label:"Bib Number"}, {key:"rfid", label:"RFID Number"},
  {key:"event", label:"Event Name"}, {key:"eventDate", label:"Event Date"}, {key:"category", label:"Category"},
  {key:"distance", label:"Distance"}, {key:"finishTime", label:"Finish Time"}, {key:"rank", label:"Rank"},
  {key:"regDate", label:"Registration Date"}, {key:"payment", label:"Payment Status"}, {key:"amountPaid", label:"Amount Paid"},
  {key:"coupon", label:"Coupon"}, {key:"team", label:"Team"}, {key:"club", label:"Club"},
  {key:"company", label:"Company"}, {key:"blood", label:"Blood Group"}, {key:"emergency", label:"Emergency Contact"},
  {key:"medical", label:"Medical Notes"}
];
const DEFAULT_ON = new Set(["name","phone","email","gender","bib","event","category","distance","city","regDate","payment"]);

function generateRecords(n){
  const records = [];
  for(let i=0;i<n;i++){
    const fn = pick(FIRST_NAMES), ln = pick(LAST_NAMES);
    const loc = pick(CITIES);
    const gender = Math.random()>0.42 ? "Male" : "Female";
    const age = 18 + Math.floor(Math.random()*45);
    const category = pick(CATEGORIES);
    const distIdx = CATEGORIES.indexOf(category);
    const payment = pick(["Paid","Paid","Paid","Pending","Failed"]);
    const status = pick(["Confirmed","Confirmed","Pending","Cancelled"]);
    const bib = pad(1000+i, 4);
    records.push({
      id: i+1,
      name: `${fn} ${ln}`,
      phone: `+91 ${pick(["98","99","70","90","88"])}${Math.floor(10000000+Math.random()*89999999)}`,
      email: `${fn.toLowerCase()}.${ln.toLowerCase()}${i}@mail.com`,
      gender, dob: `19${80+Math.floor(Math.random()*20)}-0${1+Math.floor(Math.random()*9)}-14`, age,
      address: `${Math.floor(Math.random()*900)+1}, ${pick(["MG Road","Park Street","Camp Area","Model Colony","FC Road"])}`,
      city: loc.city, state: loc.state, country:"India",
      bib, rfid: `RF-${pad(20000+i,5)}`,
      event: pick(EVENTS), eventDate: randomDateIn2026(),
      category, distance: DISTANCES[distIdx] || pick(DISTANCES),
      finishTime: status==="Confirmed" ? `0${1+Math.floor(Math.random()*3)}:${pad(Math.floor(Math.random()*59),2)}:${pad(Math.floor(Math.random()*59),2)}` : "—",
      rank: status==="Confirmed" ? (Math.floor(Math.random()*500)+1) : "—",
      regDate: randomDateIn2026(),
      payment, amountPaid: payment==="Paid" ? `₹${pick([799,999,1299,1499,1999])}` : "₹0",
      coupon: Math.random()>0.7 ? pick(["EARLYBIRD10","RUNPUNE20","NOTELAC5"]) : "—",
      team: pick(TEAMS), club: pick(["Pune Runners Club","Mumbai Road Runners","Independent","Bangalore Hash House"]),
      company: pick(COMPANIES), blood: pick(BLOOD),
      emergency: `+91 ${pick(["98","99","70"])}${Math.floor(10000000+Math.random()*89999999)}`,
      medical: Math.random()>0.85 ? pick(["Asthma","Mild knee condition","None declared"]) : "None declared",
      status, source: pick(SOURCES), tshirt: pick(TSHIRT), rfidAssigned: Math.random()>0.15
    });
  }
  return records;
}

const ALL_RECORDS = generateRecords(320);

// ---------- State ----------
let filtered = ALL_RECORDS.slice();
let currentPage = 1;
const PAGE_SIZE = 25;
let selectedIds = new Set();
let activeFilters = [];
let enabledFields = new Set(DEFAULT_ON);
let sortState = { col: null, dir: 1 };

// ---------- Filter field config ----------
const PRIMARY_FILTERS = [
  {key:"event", label:"Event Name", type:"select", options:EVENTS},
  {key:"eventId", label:"Event ID", type:"text", placeholder:"e.g. EVT-2026-014"},
  {key:"dateFrom", label:"Date Range", type:"daterange"},
  {key:"city", label:"City", type:"select", options:[...new Set(CITIES.map(c=>c.city))]},
  {key:"state", label:"State", type:"select", options:[...new Set(CITIES.map(c=>c.state))]},
  {key:"gender", label:"Gender", type:"select", options:["Male","Female"]},
  {key:"category", label:"Category", type:"select", options:CATEGORIES},
  {key:"bib", label:"Bib Number", type:"text", placeholder:"e.g. 1042"},
  {key:"name", label:"Participant Name", type:"text", placeholder:"Search name…"},
  {key:"payment", label:"Payment Status", type:"select", options:["Paid","Pending","Failed"]},
  {key:"status", label:"Registration Status", type:"select", options:["Confirmed","Pending","Cancelled"]},
  {key:"rfid", label:"RFID Number", type:"text", placeholder:"e.g. RF-20114"},
];
const EXTRA_FILTERS = [
  {key:"country", label:"Country", type:"select", options:["India"]},
  {key:"phone", label:"Phone Number", type:"text"},
  {key:"email", label:"Email", type:"text"},
  {key:"tshirt", label:"T-Shirt Size", type:"select", options:TSHIRT},
  {key:"blood", label:"Blood Group", type:"select", options:BLOOD},
  {key:"team", label:"Team Name", type:"select", options:TEAMS},
  {key:"club", label:"Club Name", type:"text"},
  {key:"company", label:"Company Name", type:"select", options:COMPANIES},
  {key:"coupon", label:"Coupon Used", type:"text"},
  {key:"source", label:"Registration Source", type:"select", options:SOURCES},
  {key:"emergency", label:"Emergency Contact", type:"text"},
  {key:"medical", label:"Medical Declaration", type:"text"},
  {key:"timingStatus", label:"Race Timing Status", type:"select", options:["Live","Synced","Pending Sync"]},
];

let showAllFilters = false;
const filterValues = {};

function fieldHTML(f){
  if(f.type === "daterange"){
    return `<div class="field date-range">
      <div><label>From Date</label><input type="date" data-key="dateFrom"></div>
      <div><label>To Date</label><input type="date" data-key="dateTo"></div>
    </div>`;
  }
  if(f.type === "select"){
    const opts = f.options.map(o=>`<option value="${o}">${o}</option>`).join("");
    return `<div class="field"><label>${f.label}</label>
      <select data-key="${f.key}"><option value="">Any</option>${opts}</select></div>`;
  }
  return `<div class="field"><label>${f.label}</label>
    <input type="text" data-key="${f.key}" placeholder="${f.placeholder||''}"></div>`;
}

function renderFilters(){
  const grid = document.getElementById("filtersGrid");
  const fields = showAllFilters ? [...PRIMARY_FILTERS, ...EXTRA_FILTERS] : PRIMARY_FILTERS;
  grid.innerHTML = fields.map(fieldHTML).join("");
  // restore values
  grid.querySelectorAll("[data-key]").forEach(el=>{
    if(filterValues[el.dataset.key] !== undefined) el.value = filterValues[el.dataset.key];
    el.addEventListener("change", ()=>{ filterValues[el.dataset.key] = el.value; });
  });
}

document.getElementById("toggleAllFilters").addEventListener("click", ()=>{
  showAllFilters = !showAllFilters;
  document.getElementById("toggleAllFilters").innerHTML =
    `<i data-lucide="sliders-horizontal"></i>${showAllFilters ? "Primary fields" : "All fields"}`;
  renderFilters();
  lucide.createIcons();
});

// ---------- Apply filters ----------
function applyFilters(){
  activeFilters = [];
  filtered = ALL_RECORDS.filter(r=>{
    for(const key in filterValues){
      const val = filterValues[key];
      if(!val) continue;
      if(key === "dateFrom"){ if(r.regDate < val) return false; continue; }
      if(key === "dateTo"){ if(r.regDate > val) return false; continue; }
      const recVal = String(r[key] ?? "").toLowerCase();
      if(!recVal.includes(val.toLowerCase())) return false;
    }
    return true;
  });
  // build chips
  for(const key in filterValues){
    if(filterValues[key]) activeFilters.push({key, value: filterValues[key]});
  }
  currentPage = 1;
  renderChips();
  renderTable();
  updateExportSummary();
}

function renderChips(){
  const row = document.getElementById("chipsRow");
  if(activeFilters.length === 0){
    row.innerHTML = `<span class="chip-empty">No active filters — showing all records</span>`;
    return;
  }
  row.innerHTML = activeFilters.map(f=>`
    <span class="chip" data-key="${f.key}">✓ ${f.value}
      <button data-remove="${f.key}"><i data-lucide="x"></i></button>
    </span>`).join("");
  lucide.createIcons();
  row.querySelectorAll("[data-remove]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const key = btn.dataset.remove;
      filterValues[key] = "";
      const input = document.querySelector(`[data-key="${key}"]`);
      if(input) input.value = "";
      applyFilters();
    });
  });
}

document.getElementById("searchDataBtn").addEventListener("click", applyFilters);
document.getElementById("resetFiltersBtn").addEventListener("click", ()=>{
  for(const k in filterValues) filterValues[k] = "";
  renderFilters();
  applyFilters();
  showToast("Filters reset");
});
document.getElementById("saveFilterBtn").addEventListener("click", ()=> showToast("Filter saved to Saved Filters"));
document.getElementById("exportCurrentBtn").addEventListener("click", ()=> showToast(`Preparing export of ${filtered.length} filtered records…`));

// ---------- Table rendering ----------
function statusPillClass(s){
  const m = {Paid:"status-paid", Confirmed:"status-confirmed", Pending:"status-pending", Failed:"status-failed", Cancelled:"status-cancelled"};
  return m[s] || "status-pending";
}
function initials(name){ return name.split(" ").map(p=>p[0]).slice(0,2).join(""); }

function renderTable(){
  const tbody = document.getElementById("tableBody");
  const start = (currentPage-1)*PAGE_SIZE;
  const pageRows = filtered.slice(start, start+PAGE_SIZE);

  tbody.innerHTML = pageRows.map(r => `
    <tr data-id="${r.id}">
      <td class="col-check"><input type="checkbox" class="row-check" data-id="${r.id}" ${selectedIds.has(r.id)?"checked":""}></td>
      <td><div class="name-cell"><span class="name-avatar">${initials(r.name)}</span>${r.name}</div></td>
      <td><span class="mono-tag">${r.bib}</span></td>
      <td>${r.phone}</td>
      <td>${r.email}</td>
      <td>${r.gender}</td>
      <td>${r.age}</td>
      <td>${r.category}</td>
      <td>${r.distance}</td>
      <td>${r.city}</td>
      <td>${r.state}</td>
      <td><span class="mono-tag">${r.rfid}</span></td>
      <td>${r.regDate}</td>
      <td><span class="status-pill ${statusPillClass(r.payment)}">${r.payment}</span></td>
      <td><span class="status-pill ${statusPillClass(r.status)}">${r.status}</span></td>
      <td class="col-actions"><button class="row-action" data-view="${r.id}"><i data-lucide="chevron-right"></i></button></td>
    </tr>
  `).join("") || `<tr><td colspan="16" style="text-align:center;padding:40px;color:var(--text-3);">No records match your filters</td></tr>`;

  lucide.createIcons();
  document.getElementById("recordCount").textContent = filtered.length.toLocaleString();
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  document.getElementById("pageInfo").textContent =
    filtered.length===0 ? "No records" : `Showing ${start+1}–${Math.min(start+PAGE_SIZE, filtered.length)} of ${filtered.length}`;
  renderPagination(totalPages);

  tbody.querySelectorAll(".row-check").forEach(cb=>{
    cb.addEventListener("click", e=> e.stopPropagation());
    cb.addEventListener("change", ()=>{
      const id = Number(cb.dataset.id);
      cb.checked ? selectedIds.add(id) : selectedIds.delete(id);
      updateSelectionCount();
    });
  });
  tbody.querySelectorAll("tr[data-id]").forEach(tr=>{
    tr.addEventListener("click", ()=> openDrawer(Number(tr.dataset.id)));
  });
  tbody.querySelectorAll("[data-view]").forEach(btn=>{
    btn.addEventListener("click", e=>{ e.stopPropagation(); openDrawer(Number(btn.dataset.view)); });
  });
  updateSelectionCount();
}

function renderPagination(totalPages){
  const wrap = document.getElementById("pagination");
  let html = "";
  const maxShown = 5;
  let startP = Math.max(1, currentPage - 2);
  let endP = Math.min(totalPages, startP + maxShown - 1);
  startP = Math.max(1, endP - maxShown + 1);
  for(let p=startP; p<=endP; p++){
    html += `<button class="page-btn ${p===currentPage?'is-active':''}" data-page="${p}">${p}</button>`;
  }
  wrap.innerHTML = html;
  wrap.querySelectorAll("[data-page]").forEach(btn=>{
    btn.addEventListener("click", ()=>{ currentPage = Number(btn.dataset.page); renderTable(); });
  });
}

function updateSelectionCount(){
  document.getElementById("selectionCount").textContent = `${selectedIds.size} selected`;
  updateExportSummary();
}

document.getElementById("selectAll").addEventListener("change", (e)=>{
  const start = (currentPage-1)*PAGE_SIZE;
  const pageRows = filtered.slice(start, start+PAGE_SIZE);
  pageRows.forEach(r => e.target.checked ? selectedIds.add(r.id) : selectedIds.delete(r.id));
  renderTable();
});

document.getElementById("tableSearch").addEventListener("input", (e)=>{
  const q = e.target.value.toLowerCase();
  filtered = ALL_RECORDS.filter(r => Object.values(r).some(v => String(v).toLowerCase().includes(q)));
  currentPage = 1;
  renderTable();
  updateExportSummary();
});

document.getElementById("densityToggle").addEventListener("click", (e)=>{
  const opt = e.target.closest(".density-opt");
  if(!opt) return;
  document.querySelectorAll(".density-opt").forEach(o=>o.classList.remove("is-active"));
  opt.classList.add("is-active");
  document.querySelector(".table-scroll").classList.toggle("compact", opt.dataset.density === "compact");
});

[document.getElementById("refreshBtn"), document.getElementById("tableRefreshBtn")].forEach(btn=>{
  btn.addEventListener("click", ()=>{
    btn.querySelector("i").style.transition = "transform .5s ease";
    btn.querySelector("i").style.transform = "rotate(360deg)";
    setTimeout(()=>{ btn.querySelector("i").style.transform = "rotate(0deg)"; }, 500);
    showToast("Data refreshed from timing feed");
  });
});
document.getElementById("columnSettingsBtn").addEventListener("click", ()=> showToast("Column visibility settings coming soon"));

// ---------- Drawer ----------
function openDrawer(id){
  const r = ALL_RECORDS.find(x=>x.id===id);
  if(!r) return;
  document.getElementById("drawerBody").innerHTML = `
    <div class="drawer-profile">
      <div class="drawer-avatar">${initials(r.name)}</div>
      <h3>${r.name}</h3>
      <p>Bib ${r.bib} · ${r.event}</p>
    </div>

    <div class="drawer-section">
      <h4>Personal Information</h4>
      <div class="drawer-grid">
        <div class="drawer-kv"><span>Gender</span><strong>${r.gender}</strong></div>
        <div class="drawer-kv"><span>Age</span><strong>${r.age}</strong></div>
        <div class="drawer-kv"><span>Date of Birth</span><strong>${r.dob}</strong></div>
        <div class="drawer-kv"><span>Blood Group</span><strong>${r.blood}</strong></div>
      </div>
    </div>

    <div class="drawer-section">
      <h4>Contact Information</h4>
      <div class="drawer-grid">
        <div class="drawer-kv"><span>Phone</span><strong>${r.phone}</strong></div>
        <div class="drawer-kv"><span>Email</span><strong>${r.email}</strong></div>
      </div>
    </div>

    <div class="drawer-section">
      <h4>Address</h4>
      <div class="drawer-grid">
        <div class="drawer-kv"><span>Address</span><strong>${r.address}</strong></div>
        <div class="drawer-kv"><span>City</span><strong>${r.city}</strong></div>
        <div class="drawer-kv"><span>State</span><strong>${r.state}</strong></div>
        <div class="drawer-kv"><span>Country</span><strong>${r.country}</strong></div>
      </div>
    </div>

    <div class="drawer-section">
      <h4>Event Information</h4>
      <div class="drawer-grid">
        <div class="drawer-kv"><span>Event</span><strong>${r.event}</strong></div>
        <div class="drawer-kv"><span>Event Date</span><strong>${r.eventDate}</strong></div>
        <div class="drawer-kv"><span>Category</span><strong>${r.category}</strong></div>
        <div class="drawer-kv"><span>Distance</span><strong>${r.distance}</strong></div>
      </div>
    </div>

    <div class="drawer-section">
      <h4>Payment Information</h4>
      <div class="drawer-grid">
        <div class="drawer-kv"><span>Status</span><strong>${r.payment}</strong></div>
        <div class="drawer-kv"><span>Amount Paid</span><strong>${r.amountPaid}</strong></div>
        <div class="drawer-kv"><span>Coupon</span><strong>${r.coupon}</strong></div>
        <div class="drawer-kv"><span>Source</span><strong>${r.source}</strong></div>
      </div>
    </div>

    <div class="drawer-section">
      <h4>Emergency Contact</h4>
      <div class="drawer-grid">
        <div class="drawer-kv"><span>Contact Number</span><strong>${r.emergency}</strong></div>
      </div>
    </div>

    <div class="drawer-section">
      <h4>Medical Information</h4>
      <div class="drawer-grid">
        <div class="drawer-kv"><span>Declaration</span><strong>${r.medical}</strong></div>
      </div>
    </div>

    <div class="drawer-section">
      <h4>Timing Information</h4>
      <div class="drawer-grid">
        <div class="drawer-kv"><span>RFID Tag</span><strong>${r.rfid}</strong></div>
        <div class="drawer-kv"><span>Finish Time</span><strong>${r.finishTime}</strong></div>
        <div class="drawer-kv"><span>Rank</span><strong>${r.rank}</strong></div>
        <div class="drawer-kv"><span>Registration Date</span><strong>${r.regDate}</strong></div>
      </div>
    </div>
  `;
  document.getElementById("drawerOverlay").classList.add("is-open");
}
document.getElementById("drawerClose").addEventListener("click", closeDrawer);
document.getElementById("drawerOverlay").addEventListener("click", (e)=>{
  if(e.target.id === "drawerOverlay") closeDrawer();
});
function closeDrawer(){ document.getElementById("drawerOverlay").classList.remove("is-open"); }

// ---------- Export Builder ----------
function renderFieldList(query=""){
  const list = document.getElementById("fieldList");
  const q = query.toLowerCase();
  const shown = FIELD_DEFS.filter(f => f.label.toLowerCase().includes(q));
  list.innerHTML = shown.map(f => `
    <label class="field-chip" draggable="true" data-key="${f.key}">
      <i data-lucide="grip-vertical" class="drag-handle"></i>
      <input type="checkbox" data-field="${f.key}" ${enabledFields.has(f.key)?"checked":""}>
      ${f.label}
    </label>
  `).join("");
  lucide.createIcons();
  list.querySelectorAll("[data-field]").forEach(cb=>{
    cb.addEventListener("change", ()=>{
      cb.checked ? enabledFields.add(cb.dataset.field) : enabledFields.delete(cb.dataset.field);
      updateExportSummary();
      renderSheetPreview();
    });
  });
  enableDragReorder(list);
}

function enableDragReorder(list){
  let dragged;
  list.querySelectorAll(".field-chip").forEach(chip=>{
    chip.addEventListener("dragstart", ()=>{ dragged = chip; chip.style.opacity = "0.4"; });
    chip.addEventListener("dragend", ()=>{ chip.style.opacity = "1"; });
    chip.addEventListener("dragover", (e)=> e.preventDefault());
    chip.addEventListener("drop", (e)=>{
      e.preventDefault();
      if(dragged && dragged !== chip){
        chip.parentNode.insertBefore(dragged, chip);
      }
    });
  });
}

document.getElementById("fieldSearch").addEventListener("input", (e)=> renderFieldList(e.target.value));
document.getElementById("selectAllFields").addEventListener("click", ()=>{
  FIELD_DEFS.forEach(f=>enabledFields.add(f.key));
  renderFieldList(document.getElementById("fieldSearch").value);
  updateExportSummary(); renderSheetPreview();
});
document.getElementById("clearAllFields").addEventListener("click", ()=>{
  enabledFields.clear();
  renderFieldList(document.getElementById("fieldSearch").value);
  updateExportSummary(); renderSheetPreview();
});

function updateExportSummary(){
  const recCount = selectedIds.size > 0 ? selectedIds.size : filtered.length;
  document.getElementById("sumRecords").textContent = recCount.toLocaleString();
  document.getElementById("sumColumns").textContent = enabledFields.size;
  const estBytes = recCount * enabledFields.size * 14;
  const kb = estBytes / 1024;
  document.getElementById("sumSize").textContent = kb > 1024 ? `${(kb/1024).toFixed(1)} MB` : `${Math.max(1,Math.round(kb))} KB`;
  const secs = Math.max(1, Math.round(estBytes / 500000));
  document.getElementById("sumTime").textContent = secs < 2 ? "<1s" : `~${secs}s`;
}

function renderSheetPreview(){
  const cols = FIELD_DEFS.filter(f => enabledFields.has(f.key));
  const table = document.getElementById("sheetPreview");
  if(cols.length === 0){
    table.innerHTML = `<tr><td style="padding:20px;color:var(--text-3);">Select at least one field to preview</td></tr>`;
    return;
  }
  const rows = filtered.slice(0,10);
  table.innerHTML = `
    <thead><tr>${cols.map(c=>`<th>${c.label}</th>`).join("")}</tr></thead>
    <tbody>${rows.map(r => `<tr>${cols.map(c=>`<td>${r[c.key] ?? ""}</td>`).join("")}</tr>`).join("") ||
      `<tr><td colspan="${cols.length}" style="padding:16px;color:var(--text-3);">No records to preview</td></tr>`}</tbody>
  `;
}

document.getElementById("previewExportBtn").addEventListener("click", ()=>{
  renderSheetPreview();
  document.querySelector(".preview-card").scrollIntoView({behavior:"smooth", block:"center"});
});
[document.getElementById("headerExportBtn"), document.getElementById("tableExportBtn"), document.getElementById("generateExportBtn")].forEach(btn=>{
  btn.addEventListener("click", ()=>{
    const fmt = document.getElementById("exportFormat").value.toUpperCase();
    const recCount = selectedIds.size > 0 ? selectedIds.size : filtered.length;
    showToast(`Generating ${fmt} export — ${recCount.toLocaleString()} records, ${enabledFields.size} columns`);
  });
});
document.getElementById("exportFormat").addEventListener("change", updateExportSummary);

// ---------- Global search ----------
document.getElementById("globalSearch").addEventListener("keydown", (e)=>{
  if(e.key === "Enter"){
    const q = e.target.value.toLowerCase();
    filtered = ALL_RECORDS.filter(r => Object.values(r).some(v => String(v).toLowerCase().includes(q)));
    currentPage = 1;
    renderTable();
    updateExportSummary();
  }
});

// ---------- Toast ----------
let toastTimer;
function showToast(msg){
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> toast.classList.remove("is-visible"), 2600);
}

// ---------- Stat counters ----------
function animateCounters(){
  document.querySelectorAll(".stat-number").forEach(el=>{
    const target = Number(el.dataset.count);
    const duration = 900;
    const start = performance.now();
    function step(now){
      const p = Math.min(1, (now-start)/duration);
      const eased = 1 - Math.pow(1-p, 3);
      el.textContent = Math.round(target*eased).toLocaleString();
      if(p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

// ---------- Nav / Page Router ----------
const pageRenderers = {
  dashboard: renderDashboardPage,
  import: renderImportPage,
  "export-history": renderExportHistoryPage,
  "saved-filters": renderSavedFiltersPage,
  users: renderUsersPage,
  reports: renderReportsPage,
  settings: renderSettingsPage,
  help: renderHelpPage
};
const renderedPages = new Set();

function goToPage(name){
  document.querySelectorAll(".nav-item").forEach(n=>n.classList.remove("is-active"));
  const navItem = document.querySelector(`.nav-item[data-nav="${name}"]`);
  if(navItem){
    navItem.classList.add("is-active");
    document.getElementById("pageTitle").textContent = navItem.dataset.title || "";
    document.getElementById("pageSub").textContent = navItem.dataset.sub || "";
  }
  document.querySelectorAll(".page-view").forEach(p=>{
    p.style.display = p.dataset.page === name ? "" : "none";
  });
  if(pageRenderers[name] && !renderedPages.has(name)){
    pageRenderers[name]();
    renderedPages.add(name);
  }
  if(name === "dashboard") animateCounters(true);
  window.scrollTo({top:0, behavior:"instant"});
  lucide.createIcons();
}

document.querySelectorAll(".nav-item").forEach(item=>{
  item.addEventListener("click", (e)=>{
    e.preventDefault();
    goToPage(item.dataset.nav);
  });
});

// ---------- Dashboard ----------
function renderDashboardPage(){
  const totalParticipants = ALL_RECORDS.length * 776; // scaled to match hero stat
  const eventCounts = {};
  ALL_RECORDS.forEach(r=> eventCounts[r.event] = (eventCounts[r.event]||0)+1);
  const topEvents = Object.entries(eventCounts).sort((a,b)=>b[1]-a[1]).slice(0,6);
  const maxCount = Math.max(...topEvents.map(e=>e[1]));

  const genderCounts = {Male:0, Female:0};
  ALL_RECORDS.forEach(r=> genderCounts[r.gender]++);
  const genderTotal = genderCounts.Male + genderCounts.Female;

  const paymentCounts = {Paid:0, Pending:0, Failed:0};
  ALL_RECORDS.forEach(r=> paymentCounts[r.payment]++);

  const ACTIVITIES = [
    {icon:"user-plus", color:"blue", text:`<strong>Aarav Sharma</strong> registered for Pune Marathon 2026`, time:"2 minutes ago"},
    {icon:"download", color:"green", text:`<strong>Suraj Moon</strong> exported 1,240 records to Excel`, time:"18 minutes ago"},
    {icon:"credit-card", color:"amber", text:`Payment confirmed for bib <strong>#1042</strong>`, time:"41 minutes ago"},
    {icon:"upload", color:"violet", text:`<strong>Neha Gupta</strong> imported a CSV batch of 320 records`, time:"1 hour ago"},
    {icon:"bookmark-plus", color:"blue", text:`New saved filter <strong>"Pune · Paid · Full Marathon"</strong> created`, time:"2 hours ago"},
    {icon:"user-check", color:"green", text:`<strong>Rahul Verma</strong> was granted Editor access`, time:"5 hours ago"},
    {icon:"alert-triangle", color:"red", text:`Payment failed for registration <strong>#1187</strong>`, time:"Yesterday"},
  ];

  const UPCOMING = [
    {mon:"AUG", day:"09", name:"Pune Marathon 2026", meta:"Pune, Maharashtra · 42.2K registered", pct:82},
    {mon:"AUG", day:"23", name:"Mumbai Half Marathon", meta:"Mumbai, Maharashtra · 18.9K registered", pct:64},
    {mon:"SEP", day:"06", name:"Bangalore 10K Challenge", meta:"Bangalore, Karnataka · 9.1K registered", pct:41},
    {mon:"SEP", day:"20", name:"Delhi Ultra Run", meta:"Delhi · 2.3K registered", pct:23},
  ];

  const iconColorClass = {blue:"icon-blue", green:"icon-green", amber:"icon-amber", violet:"icon-violet", red:"icon-blue"};

  document.getElementById("page-dashboard").innerHTML = `
    <section class="stats-grid">
      <div class="stat-card">
        <div class="stat-top"><div class="stat-icon icon-blue"><i data-lucide="users"></i></div>
        <svg class="trend" viewBox="0 0 80 28"><polyline points="0,20 12,18 24,14 36,16 48,9 60,11 72,4" /></svg></div>
        <div class="stat-number" data-count="248562">0</div>
        <div class="stat-label">Total Participants</div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><div class="stat-icon icon-amber"><i data-lucide="user-plus"></i></div>
        <svg class="trend" viewBox="0 0 80 28"><polyline points="0,22 12,20 24,21 36,15 48,17 60,8 72,10" /></svg></div>
        <div class="stat-number" data-count="1286">0</div>
        <div class="stat-label">Today's Registrations</div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><div class="stat-icon icon-green"><i data-lucide="flag"></i></div>
        <svg class="trend" viewBox="0 0 80 28"><polyline points="0,18 12,19 24,12 36,14 48,10 60,13 72,7" /></svg></div>
        <div class="stat-number" data-count="32">0</div>
        <div class="stat-label">Events</div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><div class="stat-icon icon-violet"><i data-lucide="map-pin"></i></div>
        <svg class="trend" viewBox="0 0 80 28"><polyline points="0,16 12,17 24,15 36,11 48,13 60,9 72,12" /></svg></div>
        <div class="stat-number" data-count="86">0</div>
        <div class="stat-label">Cities</div>
      </div>
    </section>

    <section class="grid-3">
      <div class="quick-action" style="grid-column:span 1;cursor:pointer" data-goto="depository">
        <div class="qa-icon"><i data-lucide="search"></i></div><strong>Search Depository</strong><span>Find any participant instantly</span>
      </div>
      <div class="quick-action" style="cursor:pointer" data-goto="import">
        <div class="qa-icon"><i data-lucide="upload"></i></div><strong>Import Data</strong><span>Upload a new CSV or Excel batch</span>
      </div>
      <div class="quick-action" style="cursor:pointer" data-goto="reports">
        <div class="qa-icon"><i data-lucide="bar-chart-3"></i></div><strong>View Reports</strong><span>Registration & revenue insights</span>
      </div>
    </section>

    <section class="two-col">
      <div class="card">
        <div class="card-header">
          <div><h2>Registrations by Event</h2><p class="muted">Top events by participant count</p></div>
        </div>
        <div class="bar-chart">
          ${topEvents.map(([name,count])=>`
            <div class="bar-col">
              <div class="bar" style="height:${Math.max(6,(count/maxCount)*120)}px" title="${name}: ${count}"></div>
              <span class="bar-lbl">${name.split(" ")[0]}</span>
            </div>`).join("")}
        </div>
      </div>

      <div class="card">
        <div class="card-header"><div><h2>Gender Split</h2><p class="muted">Across all registrations</p></div></div>
        <div class="donut-wrap">
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="46" fill="none" stroke="var(--border-soft)" stroke-width="16"/>
            <circle cx="60" cy="60" r="46" fill="none" stroke="var(--accent)" stroke-width="16"
              stroke-dasharray="${(genderCounts.Male/genderTotal*289.03).toFixed(1)} 289.03" stroke-linecap="round" transform="rotate(-90 60 60)"/>
          </svg>
          <div class="donut-legend">
            <div class="legend-row"><span class="legend-dot" style="background:var(--accent)"></span>Male<strong>${Math.round(genderCounts.Male/genderTotal*100)}%</strong></div>
            <div class="legend-row"><span class="legend-dot" style="background:var(--border)"></span>Female<strong>${Math.round(genderCounts.Female/genderTotal*100)}%</strong></div>
          </div>
        </div>
        <div class="card-header" style="margin-top:20px;margin-bottom:10px"><div><h2 style="font-size:13px">Payment Status</h2></div></div>
        <div style="display:flex;flex-direction:column;gap:8px">
          <div class="summary-row"><span>Paid</span><strong style="color:var(--green)">${paymentCounts.Paid}</strong></div>
          <div class="summary-row"><span>Pending</span><strong style="color:var(--amber)">${paymentCounts.Pending}</strong></div>
          <div class="summary-row"><span>Failed</span><strong style="color:var(--red)">${paymentCounts.Failed}</strong></div>
        </div>
      </div>
    </section>

    <section class="two-col">
      <div class="card">
        <div class="card-header"><div><h2>Recent Activity</h2><p class="muted">Latest actions across the platform</p></div></div>
        <div class="activity-feed">
          ${ACTIVITIES.map(a=>`
            <div class="activity-item">
              <div class="activity-icon ${iconColorClass[a.color]}"><i data-lucide="${a.icon}"></i></div>
              <div class="activity-body"><div class="activity-text">${a.text}</div><div class="activity-time">${a.time}</div></div>
            </div>`).join("")}
        </div>
      </div>

      <div class="card">
        <div class="card-header"><div><h2>Upcoming Events</h2><p class="muted">Registration progress</p></div></div>
        <div class="event-list">
          ${UPCOMING.map(e=>`
            <div class="event-item">
              <div class="event-date"><span class="em">${e.mon}</span><span class="ed">${e.day}</span></div>
              <div class="event-info">
                <strong>${e.name}</strong><span>${e.meta}</span>
                <div class="progress-track" style="margin-top:6px"><div class="progress-fill" style="width:${e.pct}%"></div></div>
              </div>
            </div>`).join("")}
        </div>
      </div>
    </section>
  `;
  document.querySelectorAll("[data-goto]").forEach(el=>{
    el.addEventListener("click", ()=> goToPage(el.dataset.goto));
  });
  lucide.createIcons();
}

// ---------- Import Data ----------
const IMPORT_HISTORY = [
  {id:"IMP-3391", file:"pune_marathon_batch7.xlsx", rows:842, status:"Completed", date:"2026-07-11", user:"Suraj Moon"},
  {id:"IMP-3388", file:"mumbai_half_walkins.csv", rows:156, status:"Completed", date:"2026-07-09", user:"Neha Gupta"},
  {id:"IMP-3379", file:"bangalore_10k_partner.csv", rows:2103, status:"Completed", date:"2026-07-05", user:"Rahul Verma"},
  {id:"IMP-3364", file:"delhi_ultra_early.xlsx", rows:410, status:"Failed", date:"2026-06-29", user:"Suraj Moon"},
  {id:"IMP-3350", file:"hyderabad_tri_series.csv", rows:988, status:"Completed", date:"2026-06-21", user:"Nikhil Rao"},
];
function renderImportPage(){
  document.getElementById("page-import").innerHTML = `
    <section class="two-col">
      <div class="card">
        <div class="card-header"><div><h2>Upload File</h2><p class="muted">CSV or Excel, up to 50,000 rows per file</p></div></div>

        <div class="import-steps">
          <div class="import-step is-active"><div class="step-num">1</div><span>Upload</span></div>
          <div class="step-line"></div>
          <div class="import-step"><div class="step-num">2</div><span>Map Fields</span></div>
          <div class="step-line"></div>
          <div class="import-step"><div class="step-num">3</div><span>Review</span></div>
        </div>

        <div class="dropzone" id="importDropzone" style="margin-top:16px">
          <div class="dz-icon"><i data-lucide="upload-cloud"></i></div>
          <h3>Drag & drop your file here</h3>
          <p>or click below to browse — .csv, .xlsx up to 25MB</p>
          <button class="btn btn-primary" id="browseFileBtn"><i data-lucide="folder-open"></i>Browse Files</button>
        </div>

        <div class="export-field-actions" style="margin-top:18px;justify-content:flex-start;gap:20px">
          <div class="toggle-row"><label class="toggle"><input type="checkbox" checked><span></span></label>Skip duplicate bib numbers</div>
          <div class="toggle-row"><label class="toggle"><input type="checkbox" checked><span></span></label>Auto-detect column headers</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><div><h2>Import Guidelines</h2></div></div>
        <div class="activity-feed">
          <div class="activity-item"><div class="activity-icon icon-blue"><i data-lucide="file-spreadsheet"></i></div>
            <div class="activity-body"><div class="activity-text">First row must contain column headers</div></div></div>
          <div class="activity-item"><div class="activity-icon icon-green"><i data-lucide="check-circle-2"></i></div>
            <div class="activity-body"><div class="activity-text">Bib numbers and RFID tags should be unique</div></div></div>
          <div class="activity-item"><div class="activity-icon icon-amber"><i data-lucide="calendar"></i></div>
            <div class="activity-body"><div class="activity-text">Dates must use YYYY-MM-DD format</div></div></div>
          <div class="activity-item"><div class="activity-icon icon-violet"><i data-lucide="download"></i></div>
            <div class="activity-body"><div class="activity-text"><a class="link-btn" style="display:inline-flex" href="#">Download sample template</a></div></div></div>
        </div>
      </div>
    </section>

    <section class="card">
      <div class="card-header">
        <div><h2>Import History</h2><p class="muted">Recent batches uploaded to the depository</p></div>
      </div>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Import ID</th><th>File</th><th>Rows</th><th>Uploaded By</th><th>Date</th><th>Status</th></tr></thead>
          <tbody>
            ${IMPORT_HISTORY.map(r=>`
              <tr>
                <td><span class="mono-tag">${r.id}</span></td>
                <td>${r.file}</td>
                <td>${r.rows.toLocaleString()}</td>
                <td>${r.user}</td>
                <td>${r.date}</td>
                <td><span class="status-pill ${r.status==="Completed"?"status-paid":"status-failed"}">${r.status}</span></td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
  const dz = document.getElementById("importDropzone");
  ["dragenter","dragover"].forEach(evt=> dz.addEventListener(evt, e=>{ e.preventDefault(); dz.classList.add("is-drag"); }));
  ["dragleave","drop"].forEach(evt=> dz.addEventListener(evt, e=>{ e.preventDefault(); dz.classList.remove("is-drag"); }));
  dz.addEventListener("drop", ()=> showToast("File received — mapping preview coming up"));
  document.getElementById("browseFileBtn").addEventListener("click", ()=> showToast("File picker would open here"));
  lucide.createIcons();
}

// ---------- Export History ----------
const EXPORT_HISTORY = [
  {id:"EXP-9021", name:"pune_marathon_full_export.xlsx", records:12480, cols:14, size:"2.4 MB", user:"Suraj Moon", date:"2026-07-12 14:32", status:"Ready"},
  {id:"EXP-9014", name:"mumbai_half_paid_only.csv", records:8390, cols:9, size:"980 KB", user:"Neha Gupta", date:"2026-07-10 09:05", status:"Ready"},
  {id:"EXP-9005", name:"all_events_master.xlsx", records:248562, cols:28, size:"38.1 MB", user:"Suraj Moon", date:"2026-07-08 20:14", status:"Ready"},
  {id:"EXP-8991", name:"bangalore_10k_rfid.csv", records:9142, cols:6, size:"640 KB", user:"Rahul Verma", date:"2026-07-04 11:47", status:"Expired"},
  {id:"EXP-8977", name:"delhi_ultra_medical.xlsx", records:2301, cols:11, size:"510 KB", user:"Nikhil Rao", date:"2026-06-30 16:22", status:"Processing"},
  {id:"EXP-8960", name:"weekly_registrations.csv", records:1286, cols:8, size:"92 KB", user:"Suraj Moon", date:"2026-06-28 08:00", status:"Ready"},
];
function renderExportHistoryPage(){
  const statusClass = {Ready:"status-paid", Processing:"status-pending", Expired:"status-failed"};
  document.getElementById("page-export-history").innerHTML = `
    <section class="card">
      <div class="card-header">
        <div><h2>Export History</h2><p class="muted">${EXPORT_HISTORY.length} exports · re-download within 7 days</p></div>
        <div class="table-search"><i data-lucide="search"></i><input type="text" placeholder="Search exports…" id="exportHistorySearch"></div>
      </div>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Export ID</th><th>File Name</th><th>Records</th><th>Columns</th><th>Size</th><th>Generated By</th><th>Date</th><th>Status</th><th class="col-actions">Actions</th></tr></thead>
          <tbody id="exportHistoryBody">
            ${EXPORT_HISTORY.map(r=>`
              <tr>
                <td><span class="mono-tag">${r.id}</span></td>
                <td>${r.name}</td>
                <td>${r.records.toLocaleString()}</td>
                <td>${r.cols}</td>
                <td>${r.size}</td>
                <td>${r.user}</td>
                <td>${r.date}</td>
                <td><span class="status-pill ${statusClass[r.status]}">${r.status}</span></td>
                <td>
                  <button class="row-action" title="Download" ${r.status!=="Ready"?"disabled style='opacity:.35;cursor:not-allowed'":""}><i data-lucide="download"></i></button>
                  <button class="row-action" title="Delete"><i data-lucide="trash-2"></i></button>
                </td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
  document.getElementById("exportHistorySearch").addEventListener("input", (e)=>{
    const q = e.target.value.toLowerCase();
    document.querySelectorAll("#exportHistoryBody tr").forEach(tr=>{
      tr.style.display = tr.textContent.toLowerCase().includes(q) ? "" : "none";
    });
  });
  document.querySelectorAll("#exportHistoryBody .row-action[title='Download']:not([disabled])").forEach(btn=>{
    btn.addEventListener("click", ()=> showToast("Download started"));
  });
  document.querySelectorAll("#exportHistoryBody .row-action[title='Delete']").forEach(btn=>{
    btn.addEventListener("click", (e)=>{ e.target.closest("tr").remove(); showToast("Export record deleted"); });
  });
  lucide.createIcons();
}

// ---------- Saved Filters ----------
const SAVED_FILTERS = [
  {name:"Pune · Paid · Full Marathon", desc:"Confirmed full marathon runners in Pune with completed payment", tags:["Pune","Full Marathon","Paid"], icon:"map-pin", count:4120, used:"2 days ago"},
  {name:"Pending Payments — All Events", desc:"Everyone with an outstanding payment across all events", tags:["Pending","All Events"], icon:"credit-card", count:892, used:"5 hours ago"},
  {name:"RFID Not Assigned", desc:"Confirmed registrations still missing a timing chip", tags:["RFID","Confirmed"], icon:"radio", count:341, used:"1 week ago"},
  {name:"Mumbai Half — Female 21-30", desc:"Female participants aged 21-30 in Mumbai Half Marathon", tags:["Mumbai","Female","21-30"], icon:"users", count:1560, used:"3 days ago"},
  {name:"Corporate Cup Squad Teams", desc:"All participants registered under corporate team entries", tags:["Team","Corporate"], icon:"building-2", count:2210, used:"4 days ago"},
  {name:"This Week's New Registrations", desc:"Anyone who registered in the last 7 days", tags:["Date Range","New"], icon:"calendar-days", count:1286, used:"Today"},
];
function renderSavedFiltersPage(){
  document.getElementById("page-saved-filters").innerHTML = `
    <section class="card">
      <div class="card-header">
        <div><h2>Saved Filters</h2><p class="muted">${SAVED_FILTERS.length} presets · apply instantly from the Data Depository</p></div>
        <button class="btn btn-primary" id="newSavedFilterBtn"><i data-lucide="bookmark-plus"></i>New Filter</button>
      </div>
      <div class="filter-cards">
        ${SAVED_FILTERS.map(f=>`
          <div class="filter-card">
            <div class="filter-card-top">
              <div class="filter-card-icon"><i data-lucide="${f.icon}"></i></div>
              <button class="row-action" title="Delete"><i data-lucide="trash-2"></i></button>
            </div>
            <h4>${f.name}</h4>
            <div class="fc-meta">${f.count.toLocaleString()} records · used ${f.used}</div>
            <div class="filter-card-tags">${f.tags.map(t=>`<span class="fc-tag">${t}</span>`).join("")}</div>
            <div class="filter-card-actions">
              <button class="btn btn-ghost btn-sm apply-filter-btn"><i data-lucide="filter"></i>Apply</button>
              <button class="btn btn-ghost btn-sm"><i data-lucide="download"></i>Export</button>
            </div>
          </div>`).join("")}
      </div>
    </section>
  `;
  document.getElementById("newSavedFilterBtn").addEventListener("click", ()=> goToPage("depository"));
  document.querySelectorAll(".apply-filter-btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{ showToast("Filter applied — opening Data Depository"); goToPage("depository"); });
  });
  document.querySelectorAll("#page-saved-filters .row-action[title='Delete']").forEach(btn=>{
    btn.addEventListener("click", (e)=>{ e.target.closest(".filter-card").remove(); showToast("Saved filter removed"); });
  });
  lucide.createIcons();
}

// ---------- User Management ----------
const TEAM_USERS = [
  {name:"Suraj Moon", email:"suraj.moon@notelac.com", role:"owner", status:"Active", last:"Online now"},
  {name:"Neha Gupta", email:"neha.gupta@notelac.com", role:"admin", status:"Active", last:"22 minutes ago"},
  {name:"Rahul Verma", email:"rahul.verma@notelac.com", role:"editor", status:"Active", last:"3 hours ago"},
  {name:"Nikhil Rao", email:"nikhil.rao@notelac.com", role:"editor", status:"Active", last:"Yesterday"},
  {name:"Priya Sharma", email:"priya.sharma@partner.com", role:"viewer", status:"Invited", last:"Never"},
  {name:"Vikram Iyer", email:"vikram.iyer@notelac.com", role:"viewer", status:"Suspended", last:"3 weeks ago"},
];
function renderUsersPage(){
  const roleClass = {owner:"role-owner", admin:"role-admin", editor:"role-editor", viewer:"role-viewer"};
  const statusClass = {Active:"status-paid", Invited:"status-pending", Suspended:"status-failed"};
  document.getElementById("page-users").innerHTML = `
    <section class="stats-grid" style="grid-template-columns:repeat(4,1fr)">
      <div class="stat-card"><div class="stat-top"><div class="stat-icon icon-blue"><i data-lucide="users"></i></div></div>
        <div class="stat-number">${TEAM_USERS.length}</div><div class="stat-label">Team Members</div></div>
      <div class="stat-card"><div class="stat-top"><div class="stat-icon icon-green"><i data-lucide="user-check"></i></div></div>
        <div class="stat-number">${TEAM_USERS.filter(u=>u.status==="Active").length}</div><div class="stat-label">Active</div></div>
      <div class="stat-card"><div class="stat-top"><div class="stat-icon icon-amber"><i data-lucide="mail"></i></div></div>
        <div class="stat-number">${TEAM_USERS.filter(u=>u.status==="Invited").length}</div><div class="stat-label">Pending Invites</div></div>
      <div class="stat-card"><div class="stat-top"><div class="stat-icon icon-violet"><i data-lucide="shield"></i></div></div>
        <div class="stat-number">${TEAM_USERS.filter(u=>u.role==="admin"||u.role==="owner").length}</div><div class="stat-label">Admins</div></div>
    </section>

    <section class="card">
      <div class="card-header">
        <div><h2>Team Members</h2><p class="muted">Manage roles and access to the data depository</p></div>
        <button class="btn btn-primary" id="inviteUserBtn"><i data-lucide="user-plus"></i>Invite User</button>
      </div>
      <div class="table-scroll">
        <table>
          <thead><tr><th>User</th><th>Email</th><th>Role</th><th>Status</th><th>Last Active</th><th class="col-actions">Actions</th></tr></thead>
          <tbody id="usersBody">
            ${TEAM_USERS.map(u=>`
              <tr>
                <td><div class="name-cell"><div class="name-avatar">${initials(u.name)}</div>${u.name}</div></td>
                <td>${u.email}</td>
                <td><span class="role-badge ${roleClass[u.role]}">${u.role[0].toUpperCase()+u.role.slice(1)}</span></td>
                <td><span class="status-pill ${statusClass[u.status]}">${u.status}</span></td>
                <td>${u.last}</td>
                <td>
                  <button class="row-action" title="Edit"><i data-lucide="pencil"></i></button>
                  <button class="row-action" title="Remove"><i data-lucide="user-x"></i></button>
                </td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
  document.getElementById("inviteUserBtn").addEventListener("click", ()=> showToast("Invite link sent"));
  document.querySelectorAll("#usersBody .row-action[title='Edit']").forEach(btn=>{
    btn.addEventListener("click", ()=> showToast("Edit role — coming soon"));
  });
  document.querySelectorAll("#usersBody .row-action[title='Remove']").forEach(btn=>{
    btn.addEventListener("click", (e)=>{ e.target.closest("tr").remove(); showToast("User removed"); });
  });
  lucide.createIcons();
}

// ---------- Reports ----------
function renderReportsPage(){
  const eventCounts = {};
  ALL_RECORDS.forEach(r=> eventCounts[r.event] = (eventCounts[r.event]||0)+1);
  const rows = Object.entries(eventCounts).sort((a,b)=>b[1]-a[1]);
  const maxCount = Math.max(...rows.map(r=>r[1]));
  const revenue = ALL_RECORDS.filter(r=>r.payment==="Paid").reduce((s,r)=> s + Number(r.amountPaid.replace(/[^\d]/g,"")||0), 0);

  const REPORT_TEMPLATES = [
    {icon:"users", name:"Registration Summary", desc:"Participant counts by event, category & city"},
    {icon:"indian-rupee", name:"Revenue Report", desc:"Payment totals, refunds and coupon usage"},
    {icon:"radio", name:"RFID Assignment", desc:"Chip allocation status across events"},
    {icon:"trending-up", name:"Growth Trend", desc:"Day-over-day registration velocity"},
  ];

  document.getElementById("page-reports").innerHTML = `
    <section class="stats-grid">
      <div class="stat-card"><div class="stat-top"><div class="stat-icon icon-blue"><i data-lucide="users"></i></div></div>
        <div class="stat-number">${ALL_RECORDS.length.toLocaleString()}</div><div class="stat-label">Sample Records Analyzed</div></div>
      <div class="stat-card"><div class="stat-top"><div class="stat-icon icon-green"><i data-lucide="indian-rupee"></i></div></div>
        <div class="stat-number">₹${revenue.toLocaleString()}</div><div class="stat-label">Revenue (Paid)</div></div>
      <div class="stat-card"><div class="stat-top"><div class="stat-icon icon-amber"><i data-lucide="percent"></i></div></div>
        <div class="stat-number">${Math.round(ALL_RECORDS.filter(r=>r.payment==="Paid").length/ALL_RECORDS.length*100)}%</div><div class="stat-label">Payment Success Rate</div></div>
      <div class="stat-card"><div class="stat-top"><div class="stat-icon icon-violet"><i data-lucide="flag"></i></div></div>
        <div class="stat-number">${rows.length}</div><div class="stat-label">Active Events</div></div>
    </section>

    <section class="card">
      <div class="card-header"><div><h2>Report Templates</h2><p class="muted">Generate a ready-made report in one click</p></div></div>
      <div class="grid-3">
        ${REPORT_TEMPLATES.map(t=>`
          <div class="quick-action gen-report-btn" style="cursor:pointer">
            <div class="qa-icon"><i data-lucide="${t.icon}"></i></div>
            <strong>${t.name}</strong><span>${t.desc}</span>
          </div>`).join("")}
      </div>
    </section>

    <section class="card">
      <div class="card-header"><div><h2>Registrations per Event</h2><p class="muted">Full breakdown, sample dataset</p></div></div>
      <div style="display:flex;flex-direction:column;gap:12px">
        ${rows.map(([name,count])=>`
          <div>
            <div class="summary-row" style="margin-bottom:5px"><span>${name}</span><strong>${count}</strong></div>
            <div class="progress-track"><div class="progress-fill" style="width:${(count/maxCount*100).toFixed(0)}%"></div></div>
          </div>`).join("")}
      </div>
    </section>
  `;
  document.querySelectorAll(".gen-report-btn").forEach(btn=>{
    btn.addEventListener("click", ()=> showToast("Report generated — check Export History"));
  });
  lucide.createIcons();
}

// ---------- Settings ----------
function renderSettingsPage(){
  document.getElementById("page-settings").innerHTML = `
    <section class="card">
      <div class="settings-layout">
        <div class="settings-tabs" id="settingsTabs">
          <button class="settings-tab is-active" data-tab="profile"><i data-lucide="user"></i>Profile</button>
          <button class="settings-tab" data-tab="org"><i data-lucide="building-2"></i>Organization</button>
          <button class="settings-tab" data-tab="notifications"><i data-lucide="bell"></i>Notifications</button>
          <button class="settings-tab" data-tab="security"><i data-lucide="shield-check"></i>Security & API</button>
        </div>

        <div>
          <div class="settings-panel is-active" data-panel="profile">
            <h3 class="section-title">Profile</h3>
            <div class="form-grid">
              <div class="field"><label>Full Name</label><input type="text" value="Suraj Moon"></div>
              <div class="field"><label>Email</label><input type="text" value="notelac.tech@gmail.com"></div>
              <div class="field"><label>Role</label><input type="text" value="Race Ops Admin" disabled></div>
              <div class="field"><label>Phone</label><input type="text" value="+91 98765 43210"></div>
            </div>
            <button class="btn btn-primary" style="width:fit-content" id="saveProfileBtn"><i data-lucide="check"></i>Save Changes</button>
          </div>

          <div class="settings-panel" data-panel="org">
            <h3 class="section-title">Organization</h3>
            <div class="form-grid">
              <div class="field"><label>Organization Name</label><input type="text" value="Notelac Technologies Pvt. Ltd."></div>
              <div class="field"><label>Timezone</label><select><option>Asia/Kolkata (GMT+5:30)</option></select></div>
              <div class="field"><label>Default Currency</label><select><option>INR (₹)</option><option>USD ($)</option></select></div>
              <div class="field"><label>Data Retention</label><select><option>12 months</option><option>24 months</option><option>Forever</option></select></div>
            </div>
            <button class="btn btn-primary" style="width:fit-content"><i data-lucide="check"></i>Save Changes</button>
          </div>

          <div class="settings-panel" data-panel="notifications">
            <h3 class="section-title">Notifications</h3>
            <div class="toggle-row"><label class="toggle"><input type="checkbox" checked><span></span></label>Email me when an export finishes</div>
            <div class="toggle-row"><label class="toggle"><input type="checkbox" checked><span></span></label>Email me on payment failures</div>
            <div class="toggle-row"><label class="toggle"><input type="checkbox"><span></span></label>Daily registration summary digest</div>
            <div class="toggle-row"><label class="toggle"><input type="checkbox" checked><span></span></label>New team member invites</div>
          </div>

          <div class="settings-panel" data-panel="security">
            <h3 class="section-title">Security & API Keys</h3>
            <div class="toggle-row"><label class="toggle"><input type="checkbox" checked><span></span></label>Two-factor authentication</div>
            <div class="api-key-row"><code>ntlc_live_sk_••••••••••••8f21</code><button class="row-action" title="Copy"><i data-lucide="copy"></i></button><button class="row-action" title="Regenerate"><i data-lucide="refresh-cw"></i></button></div>
            <button class="btn btn-ghost" style="width:fit-content" id="genApiKeyBtn"><i data-lucide="key"></i>Generate New API Key</button>
          </div>
        </div>
      </div>
    </section>
  `;
  document.querySelectorAll(".settings-tab").forEach(tab=>{
    tab.addEventListener("click", ()=>{
      document.querySelectorAll(".settings-tab").forEach(t=>t.classList.remove("is-active"));
      document.querySelectorAll(".settings-panel").forEach(p=>p.classList.remove("is-active"));
      tab.classList.add("is-active");
      document.querySelector(`.settings-panel[data-panel="${tab.dataset.tab}"]`).classList.add("is-active");
    });
  });
  document.getElementById("saveProfileBtn").addEventListener("click", ()=> showToast("Profile updated"));
  document.getElementById("genApiKeyBtn").addEventListener("click", ()=> showToast("New API key generated"));
  lucide.createIcons();
}

// ---------- Help ----------
const FAQS = [
  {q:"How do I export only paid registrations?", a:"Go to Data Depository, use the Payment Status filter to select \"Paid\", then click Search Data followed by Export Current Filter."},
  {q:"Can I schedule recurring exports?", a:"Not yet in this build — recurring/scheduled exports are on the roadmap. For now, exports are generated on demand from the Data Depository or Reports page."},
  {q:"What file formats are supported for import?", a:"CSV and Excel (.xlsx) files up to 25MB and 50,000 rows per file are supported."},
  {q:"How long are exported files kept?", a:"Exported files remain downloadable from Export History for 7 days before they expire."},
  {q:"Who can invite new team members?", a:"Only users with the Owner or Admin role can invite new team members from the User Management page."},
];
function renderHelpPage(){
  document.getElementById("page-help").innerHTML = `
    <section class="card">
      <div class="card-header"><div><h2>How can we help?</h2><p class="muted">Search docs, browse FAQs or reach the Notelac team</p></div></div>
      <div class="global-search" style="width:100%;max-width:520px">
        <i data-lucide="search"></i><input type="text" placeholder="Search help articles…">
      </div>
    </section>

    <section class="help-cards">
      <div class="help-card"><div class="hc-icon"><i data-lucide="book-open"></i></div><h4>Documentation</h4><p>Guides for import, export & filters</p></div>
      <div class="help-card"><div class="hc-icon"><i data-lucide="message-circle"></i></div><h4>Live Chat</h4><p>Chat with the Notelac support team</p></div>
      <div class="help-card"><div class="hc-icon"><i data-lucide="mail"></i></div><h4>Email Support</h4><p>support@notelac.com · replies within 24h</p></div>
    </section>

    <section class="card">
      <div class="card-header"><div><h2>Frequently Asked Questions</h2></div></div>
      <div id="faqList">
        ${FAQS.map((f,i)=>`
          <div class="faq-item${i===0?" is-open":""}">
            <div class="faq-q"><span>${f.q}</span><i data-lucide="chevron-down"></i></div>
            <div class="faq-a">${f.a}</div>
          </div>`).join("")}
      </div>
    </section>
  `;
  document.querySelectorAll("#faqList .faq-q").forEach(q=>{
    q.addEventListener("click", ()=> q.closest(".faq-item").classList.toggle("is-open"));
  });
  lucide.createIcons();
}

// ---------- Init ----------
renderFilters();
renderChips();
renderTable();
renderFieldList();
updateExportSummary();
renderSheetPreview();
lucide.createIcons();
goToPage("dashboard");
