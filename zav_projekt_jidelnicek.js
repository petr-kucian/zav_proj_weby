console.log("JS načten");

// =======================
// NAČTENÍ DAT
// =======================

let meals = JSON.parse(localStorage.getItem("meals")) || [];
let editingMealId = null;

const mealForm = document.getElementById("mealForm");
const mealList = document.getElementById("mealList");
const nutritionSummary = document.getElementById("nutritionSummary");

// =======================
// ULOŽENÍ JÍDLA
// =======================

if (mealForm) {

    mealForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const meal = {
            id: editingMealId || Date.now(),
            name: document.getElementById("mealName").value,
            date: document.getElementById("mealDate").value,
            type: document.getElementById("mealType").value,
            calories: document.getElementById("mealCalories").value,
            protein: document.getElementById("mealProtein").value,
            fat: document.getElementById("mealFat").value,
            carbs: document.getElementById("mealCarbs").value,
            weight: document.getElementById("mealWeight").value,
            note: document.getElementById("mealNote").value
        };

        if (editingMealId) {

    meals = meals.filter(
        item => item.id !== editingMealId
    );

    editingMealId = null;
}

meals.push(meal);

localStorage.setItem(
    "meals",
    JSON.stringify(meals)
);

        renderMeals();
        renderSummary();

        mealForm.reset();
    });
}

// =======================
// VÝPIS JÍDEL
// =======================

function renderMeals() {

    if (!mealList) return;

    mealList.innerHTML = "";

    const sorted = [...meals].sort((a, b) =>
        new Date(b.date) - new Date(a.date)
    );

    sorted.forEach(meal => {

        mealList.innerHTML += `
            <div class="plan-item">

                <div class="plan-content">
                    <strong>${meal.name}</strong><br>
                    ${meal.type} | ${meal.date}<br>
                    ${meal.calories} kcal

                    ${meal.note
                        ? `<br><em>${meal.note}</em>`
                        : ""}
                </div>

                <div class="plan-actions">

    <button onclick="editMeal(${meal.id})">
        Upravit
    </button>

    <button onclick="deleteMeal(${meal.id})">
        Smazat
    </button>

</div>

            </div>
        `;
    });
}

// =======================
// DENNÍ SOUČTY
// =======================

function renderSummary() {

    if (!nutritionSummary) return;

    const today = new Date().toISOString().split("T")[0];

    const todayMeals = meals.filter(
        meal => meal.date === today
    );

    let totalCalories = 0;
    let totalProtein = 0;
    let totalFat = 0;
    let totalCarbs = 0;

    todayMeals.forEach(meal => {

        totalCalories += Number(meal.calories || 0);
        totalProtein += Number(meal.protein || 0);
        totalFat += Number(meal.fat || 0);
        totalCarbs += Number(meal.carbs || 0);

    });

    nutritionSummary.innerHTML = `

        <div class="stats-grid">

            <div class="stat-card">
                <h4>Kalorie</h4>
                <p>${totalCalories} kcal</p>
            </div>

            <div class="stat-card">
                <h4>Bílkoviny</h4>
                <p>${totalProtein} g</p>
            </div>

            <div class="stat-card">
                <h4>Tuky</h4>
                <p>${totalFat} g</p>
            </div>

            <div class="stat-card">
                <h4>Sacharidy</h4>
                <p>${totalCarbs} g</p>
            </div>

        </div>

    `;
}

function editMeal(id) {

    const meal = meals.find(
        item => item.id === id
    );

    if (!meal) return;

    document.getElementById("mealName").value =
        meal.name;

    document.getElementById("mealDate").value =
        meal.date;

    document.getElementById("mealType").value =
        meal.type;

    document.getElementById("mealCalories").value =
        meal.calories;

    document.getElementById("mealProtein").value =
        meal.protein;

    document.getElementById("mealFat").value =
        meal.fat;

    document.getElementById("mealCarbs").value =
        meal.carbs;

    document.getElementById("mealWeight").value =
        meal.weight;

    document.getElementById("mealNote").value =
        meal.note;

    editingMealId = meal.id;

    meals = meals.filter(
        item => item.id !== id
    );

    localStorage.setItem(
        "meals",
        JSON.stringify(meals)
    );

    renderMeals();
    renderSummary();
}

// =======================
// SMAZÁNÍ JÍDLA
// =======================

function deleteMeal(id) {

    const confirmDelete = confirm(
        "Opravdu chceš smazat toto jídlo?"
    );

    if (!confirmDelete) return;

    meals = meals.filter(
        meal => meal.id !== id
    );

    localStorage.setItem(
        "meals",
        JSON.stringify(meals)
    );

    renderMeals();
    renderSummary();
}

// =======================
// GLOBAL
// =======================

window.deleteMeal = deleteMeal;
window.editMeal = editMeal;

// =======================
// START
// =======================

renderMeals();
renderSummary();

console.log("Načtená jídla:", meals);
console.log("Konec JS");