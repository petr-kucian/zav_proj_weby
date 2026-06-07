// DASHBOARD - DNEŠNÍ PŘEHLED
// tady si načítám prvek z HTML, kam se bude vypisovat dnešní přehled
const todayOverview = document.getElementById("todayOverview");

// kontrola, jestli ten element fakt existuje, aby to nespadlo na error
if (todayOverview) {

    // vezmu dnešní datum a ořežu ho jen na YYYY-MM-DD
    const today = new Date().toISOString().split("T")[0];

    // načtu data z localStorage (jídla a tréninky), když tam nic není, dám prázdné pole
    const mealsData = JSON.parse(localStorage.getItem("meals")) || [];
    const performancesData = JSON.parse(localStorage.getItem("performances")) || [];

    // vyfiltruju jen dnešní jídla podle data
    const todayMeals = mealsData.filter(m => m.date === today);

    // vyfiltruju jen dnešní tréninky podle data
    const todayPerformances = performancesData.filter(p => p.date === today);

    // sečtu všechny kalorie z dnešních jídel
    const totalCalories = todayMeals.reduce((sum, m) => sum + Number(m.calories || 0), 0);

    // sečtu všechny bílkoviny
    const totalProtein = todayMeals.reduce((sum, m) => sum + Number(m.protein || 0), 0);

    // sečtu všechny tuky
    const totalFat = todayMeals.reduce((sum, m) => sum + Number(m.fat || 0), 0);

    // sečtu všechny sacharidy
    const totalCarbs = todayMeals.reduce((sum, m) => sum + Number(m.carbs || 0), 0);

    // spočítám celkový čas tréninku v minutách
    const totalTrainingTime = todayPerformances.reduce((sum, p) => sum + Number(p.duration || 0), 0);

    // když dneska není žádné jídlo ani trénink, zobrazí se hláška
    if (todayMeals.length === 0 && todayPerformances.length === 0) {
        todayOverview.innerHTML = `<p>Zatím nejsou žádná dnešní data.</p>`;
    }

    // sem se vypíše celý dashboard jako HTML
    todayOverview.innerHTML = `
        <div class="dashboard-simple">

            <div class="dash-row">
                <span>Tréninky:</span>
                <strong>${todayPerformances.length}</strong>
            </div>

            <div class="dash-row">
                <span>Minuty:</span>
                <strong>${totalTrainingTime}</strong>
            </div>

            <div class="dash-row">
                <span>Jídla:</span>
                <strong>${todayMeals.length}</strong>
            </div>

            <hr>

            <div class="dash-row">
                <span>Kalorie:</span>
                <strong>${totalCalories} kcal</strong>
            </div>

            <div class="dash-row">
                <span>Bílkoviny:</span>
                <strong>${totalProtein} g</strong>
            </div>

            <div class="dash-row">
                <span>Tuky:</span>
                <strong>${totalFat} g</strong>
            </div>

            <div class="dash-row">
                <span>Sacharidy:</span>
                <strong>${totalCarbs} g</strong>
            </div>

        </div>
    `;
}