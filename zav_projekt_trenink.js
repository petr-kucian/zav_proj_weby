// ===== TRÉNINK - VÝKONY =====

let tempTransfer = null;
let performances = JSON.parse(localStorage.getItem("performances")) || [];
let plans = JSON.parse(localStorage.getItem("plans")) || [];

const performanceForm = document.getElementById("performanceForm");
const performanceTable = document.querySelector("#performanceTable tbody");

const planForm = document.getElementById("planForm");
const planList = document.getElementById("planList");


// =======================
// VÝKONY
// =======================

if (performanceForm) {

    performanceForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const item = {
            id: tempTransfer ? tempTransfer.id : Date.now(),
            activity: document.getElementById("activity").value,
            date: document.getElementById("performanceDate").value,
            duration: document.getElementById("duration").value,
            repetitions: document.getElementById("repetitions").value,
            notes: document.getElementById("notes").value
        };

        performances.push(item);
        localStorage.setItem("performances", JSON.stringify(performances));

        tempTransfer = null;

        renderPerformances();
        performanceForm.reset();
    });
}

function editPerformance(id) {

    const item = performances.find(p => p.id === id);
    if (!item) return;

    document.getElementById("activity").value = item.activity;
    document.getElementById("performanceDate").value = item.date;
    document.getElementById("duration").value = item.duration;
    document.getElementById("repetitions").value = item.repetitions;
    document.getElementById("notes").value = item.notes;

    performances = performances.filter(p => p.id !== id);

    localStorage.setItem("performances", JSON.stringify(performances));
    renderPerformances();
}


// =======================
// PLÁNY
// =======================

if (planForm) {

    planForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const dateValue = document.getElementById("planDate").value;
        const selectedDate = new Date(dateValue);
        const today = new Date();

        today.setHours(0, 0, 0, 0);
        selectedDate.setHours(0, 0, 0, 0);

        const planItem = {
            id: Date.now(),
            date: dateValue,
            type: document.getElementById("planType").value
        };

        // 🔴 MINULOST → nabídka přesunu do výkonu
        if (selectedDate < today) {

            const move = confirm(
                "Datum je v minulosti.\nChceš to upravit ve VÝKONU?"
            );

            if (move) {

                movePlanToPerformance(planItem);
                return;

            } else {

                document.getElementById("planDate").value = planItem.date;
                document.getElementById("planType").value = planItem.type;
                return;
            }
        }

        plans.push(planItem);
        localStorage.setItem("plans", JSON.stringify(plans));

        renderPlans();
        planForm.reset();
    });
}


// =======================
// PŘESUN DO VÝKONU (jen formulář)
// =======================

function movePlanToPerformance(item) {

    document.getElementById("activity").value = item.type;
    document.getElementById("performanceDate").value = item.date;

    tempTransfer = {
        id: item.id,
        activity: item.type,
        date: item.date,
        duration: "",
        repetitions: "",
        notes: ""
    };

    alert("Data přesunuta do formuláře výkonu – uprav a ulož.");
}


// =======================
// RENDER PLÁNY
// =======================

function renderPlans() {

    if (!planList) return;

    planList.innerHTML = "";

    const sorted = [...plans].sort((a, b) =>
        new Date(a.date) - new Date(b.date)
    );

    sorted.forEach(plan => {

        planList.innerHTML += `
    <div class="plan-item">

        <div class="plan-content">
            <strong>${plan.date}</strong><br>
            ${plan.type}
        </div>

        <div class="plan-actions">
            <button onclick="editPlan(${plan.id})">Upravit</button>
            <button onclick="deletePlan(${plan.id})">Smazat</button>
        </div>

    </div>
`;
    });
}


// =======================
// EDIT PLÁN
// =======================

function editPlan(id) {

    const item = plans.find(p => p.id === id);
    if (!item) return;

    document.getElementById("planDate").value = item.date;
    document.getElementById("planType").value = item.type;

    plans = plans.filter(p => p.id !== id);

    localStorage.setItem("plans", JSON.stringify(plans));
    renderPlans();
}


// =======================
// RENDER VÝKONY
// =======================

function renderPerformances() {

    if (!performanceTable) return;

    performanceTable.innerHTML = "";

    const sorted = [...performances].sort((a, b) =>
        new Date(a.date) - new Date(b.date)
    );

    sorted.forEach(p => {

        performanceTable.innerHTML += `
<tr>
    <td>${p.date}</td>
    <td>${p.activity}</td>
    <td>${p.duration}</td>
    <td>${p.repetitions}</td>
    <td>${p.notes ? p.notes : "-"}</td>
    <td>
        <button onclick="editPerformance(${p.id})">Upravit</button>
        <button onclick="deletePerformance(${p.id})">Smazat</button>
    </td>
</tr>
`;
    });
}

function deletePerformance(id) {

    const confirmDelete = confirm(
        "Opravdu chceš smazat tento výkon?\nTato akce je nevratná."
    );

    if (!confirmDelete) return;

    performances = performances.filter(p => p.id !== id);

    localStorage.setItem("performances", JSON.stringify(performances));

    renderPerformances();
}

function deletePlan(id) {

    const confirmDelete = confirm(
        "Opravdu chceš smazat tento plán?\nTato akce je nevratná."
    );

    if (!confirmDelete) return;

    plans = plans.filter(p => p.id !== id);

    localStorage.setItem("plans", JSON.stringify(plans));

    renderPlans();
}


// =======================
// GLOBAL ACCESS
// =======================

window.editPlan = editPlan;
window.editPerformance = editPerformance;
window.deletePerformance = deletePerformance;
window.deletePlan = deletePlan;


// =======================
// INIT
// =======================

renderPerformances();
renderPlans();