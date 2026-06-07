// =======================
// STATISTIKY HRÁČŮ
// =======================

let players = [];
let selectedPlayer = null;
let currentPlayerId = null;

const playerList = document.getElementById("playerList");
const playerInfo = document.getElementById("playerInfo");
const search = document.getElementById("search");

// API KEY
const API_KEY = "31d6cfe0d16ae931b73c59d7e0c089c0";

// =======================
// EMPTY DETAIL
// =======================

function renderEmptyDetail() {
    playerInfo.innerHTML = `
        <h3>Detail hráče</h3>
        <p>Vyber hráče ze seznamu.</p>
    `;
}

// =======================
// LOAD API
// =======================

async function loadPlayers() {
    try {
        playerList.innerHTML = "<li>Načítám hráče...</li>";

        const response = await fetch(
            "https://mottl.delta-www.cz/api/api.php?path=players_kucian",
            {
                headers: {
                    "X-API-Key": "31d6cfe0d16ae931b73c59d7e0c089c0"
                }
            }
        );

        const text = await response.text();

        if (!response.ok) {
            console.error("STATUS:", response.status);
            console.error("API ERROR:", text);
            throw new Error("API error");
        }

        players = JSON.parse(text);

        renderPlayers(players);
        renderEmptyDetail();

    } catch (error) {
        console.error("LOAD ERROR:", error);
        playerList.innerHTML = "<li>Chyba při načítání dat.</li>";
    }
}

// =======================
// LIST PLAYERS
// =======================

function showCreateForm() {
    playerInfo.innerHTML = `
        <h3>Nový hráč</h3>

        <div class="form-group">
            <label>Jméno</label>
            <input id="new_first_name">
        </div>

        <div class="form-group">
            <label>Příjmení</label>
            <input id="new_last_name">
        </div>

        <div class="stats-grid">
            <div class="form-group">
                <label>Góly</label>
                <input id="new_goals" type="number">
            </div>

            <div class="form-group">
                <label>Asistence</label>
                <input id="new_assists" type="number">
            </div>
        </div>

        <button onclick="createPlayer()">Vytvořit</button>
        <button onclick="renderEmptyDetail()">Zrušit</button>
    `;
}

function renderPlayers(filtered) {
    playerList.innerHTML = "";

    filtered.forEach(player => {
        const li = document.createElement("li");
        li.textContent = `${player.first_name} ${player.last_name}`;
        li.onclick = () => showPlayer(player);
        playerList.appendChild(li);
    });

    const btn = document.createElement("button");
    btn.textContent = "➕ Nový hráč";
    btn.style.width = "100%";
    btn.onclick = showCreateForm;

    playerList.appendChild(btn);
}


// =======================
// VIEW MODE
// =======================

function showPlayer(player) {

    selectedPlayer = player;

    // 🔥 HARD FIX: vždy uložit ID zvlášť
    currentPlayerId = player.player_id ?? player.id;

    console.log("SELECTED:", player);
    console.log("CURRENT ID:", currentPlayerId);

    playerInfo.innerHTML = `
        <h3>Detail hráče</h3>

        <h4 style="margin:8px 0 12px 0;">
            ${player.first_name} ${player.last_name}
        </h4>

        <div class="stats-grid stats-grid--compact">
            ...
        </div>

        <div class="gap">
            <button onclick="showEditForm()">Upravit hráče</button>
        </div>
    `;
}

// =======================
// EDIT FORM
// =======================

function showEditForm() {
    playerInfo.innerHTML = `
        <h3>Úprava hráče</h3>
        <h4>${selectedPlayer.first_name} ${selectedPlayer.last_name}</h4>

        <div class="stats-grid">

            <input id="goals" type="number" value="${selectedPlayer.goals ?? 0}">
            <input id="assists" type="number" value="${selectedPlayer.assists ?? 0}">
            <input id="shots_on_goal" type="number" value="${selectedPlayer.shots_on_goal ?? 0}">
            <input id="faceoffs_won" type="number" value="${selectedPlayer.faceoffs_won ?? 0}">
            <input id="penalty_minutes" type="number" value="${selectedPlayer.penalty_minutes ?? 0}">
            <input id="shooting_percentage" type="number" value="${selectedPlayer.shooting_percentage ?? 0}">
            <input id="ice_time" type="text" value="${selectedPlayer.ice_time ?? ""}">
            <input id="hits" type="number" value="${selectedPlayer.hits ?? 0}">
            <input id="blocks" type="number" value="${selectedPlayer.blocks ?? 0}">
            <input id="saves" type="number" value="${selectedPlayer.saves ?? 0}">
            <input id="save_percentage" type="number" value="${selectedPlayer.save_percentage ?? 0}">
            <input id="goals_against_average" type="number" value="${selectedPlayer.goals_against_average ?? 0}">
            <input id="shutouts" type="number" value="${selectedPlayer.shutouts ?? 0}">
            <input id="shots_faced" type="number" value="${selectedPlayer.shots_faced ?? 0}">

        </div>

        <button onclick="savePlayer()">Uložit</button>
        <button onclick="showPlayer(selectedPlayer)">Zrušit</button>
    `;
}

// =======================
// SAVE PLAYER (FIXED)
// =======================

async function savePlayer() {

    const getNum = (id) =>
        Number(document.getElementById(id)?.value || 0);

    const playerId = currentPlayerId; // 🔥 JEDINÝ ZDROJ PRAVDY

    console.log("SAVE PLAYER ID:", playerId);

    if (!playerId) {
        alert("Chybí ID hráče");
        console.error("selectedPlayer:", selectedPlayer);
        console.error("currentPlayerId:", currentPlayerId);
        return;
    }

    const updated = {
        id: playerId,

        goals: getNum("goals"),
        assists: getNum("assists"),
        shots_on_goal: getNum("shots_on_goal"),
        faceoffs_won: getNum("faceoffs_won"),
        penalty_minutes: getNum("penalty_minutes"),
        shooting_percentage: getNum("shooting_percentage"),
        ice_time: document.getElementById("ice_time")?.value || "",
        hits: getNum("hits"),
        blocks: getNum("blocks"),
        saves: getNum("saves"),
        save_percentage: getNum("save_percentage"),
        goals_against_average: getNum("goals_against_average"),
        shutouts: getNum("shutouts"),
        shots_faced: getNum("shots_faced")
    };
console.log("PLAYER ID BEFORE FETCH:", playerId);   
    try {
        const res = await fetch(
            `https://mottl.delta-www.cz/api/api.php?path=players_kucian/${playerId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "X-API-Key": "31d6cfe0d16ae931b73c59d7e0c089c0"
                },
                body: JSON.stringify(updated)
            }
        );

        const text = await res.text();
        console.log("ODPOVĚĎ:", text);

        if (!res.ok) throw new Error(text);

        alert("✔ Uloženo");
        await loadPlayers();

    } catch (err) {
        console.error(err);
        alert("❌ Nepodařilo se uložit");
    }
}

// =======================
// CREATE PLAYER
// =======================

async function createPlayer() {

    const newPlayer = {
        first_name: document.getElementById("new_first_name").value,
        last_name: document.getElementById("new_last_name").value,
        goals: Number(document.getElementById("new_goals").value),
        assists: Number(document.getElementById("new_assists").value)
    };

    const res = await fetch(
        "https://mottl.delta-www.cz/api/api.php?path=players_kucian",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-API-Key": "31d6cfe0d16ae931b73c59d7e0c089c0"
            },
            body: JSON.stringify(newPlayer)
        }
    );

    const text = await res.text();

    if (!res.ok) {
        console.error("CREATE ERROR:", text);
        alert("Vytvoření selhalo");
        return;
    }

    alert("Hráč vytvořen");
    loadPlayers();
}

// =======================
// SEARCH
// =======================

search.addEventListener("input", () => {
    const val = search.value.toLowerCase();

    const filtered = players.filter(p =>
        `${p.first_name} ${p.last_name}`.toLowerCase().includes(val)
    );

    renderPlayers(filtered);
});

// =======================
// INIT
// =======================

loadPlayers();

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js")
            .then(() => console.log("SW registrován"))
            .catch(err => console.error("SW chyba:", err));
    });
}