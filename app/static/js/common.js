window.Is_chage = false;
window.TeamId = 33;
window.MatchCount = 1;
window.HowShow = 1;
window.WherePlayed = 3;
window.AllStatsSet = new Set();
window.AllStatsArray = [];
window.CurrStat = "";
window.MatchCountCompare = 5;
const trans = {
    "shots": "Удары",
    "shots_on_goal": "Удары в створ",
    "offsides": "Оффсайды",
    "corners": "Угловые",
    "yellow_cards": "Желтые карточки",
    "red_cards": "Красные карточки",
    "possession": "Владение мячом"
};

const reverse_trans = {
    "Удары": "shots",
    "Удары в створ": "shots_on_goal",
    "Оффсайды": "offsides",
    "Угловые": "corners",
    "Желтые карточки": "yellow_cards",
    "Красные карточки": "red_cards",
    "Владение мячом": "possession"
};

const icons = {
    "shots": "/static/images/shot.png",
    "shots_on_goal": "/static/images/shot-on-target.png",
    "offsides": "/static/images/offside.png",
    "corners": "/static/images/corner.png",
    "yellow_cards": "/static/images/yellow-card.png",
    "red_cards": "/static/images/red-card.png",
    "possession": "/static/images/possession.svg"
};

function save(value, teams = window.teamsData) {
    if (window.TeamId != value) window.Is_chage = true;
    window.TeamId = value;
    const img = document.getElementById("team_logo");
    img.src = "https://media.api-sports.io/football/teams/" + value + ".png";
    document.getElementById("team_logo_text").textContent = teams[value];
}
window.addEventListener("load", () => {
    save(window.TeamId);
});
function save_count(value) {
    if (window.MatchCount != value) window.Is_chage = true;
    window.MatchCount = value;
}

function save_how_show(value) {
    if (window.HowShow != value) window.Is_chage = true;
    window.HowShow = value;
}

function save_where_played(value) {
    if (window.WherePlayed != value) window.Is_chage = true;
    window.WherePlayed = value;
}

function save_stat(value, flag) {
    if (flag) window.AllStatsSet.add(value);
    else window.AllStatsSet.delete(value);
    window.AllStatsArray = [...window.AllStatsSet];
}
function getStatBox(k) {
    return document.querySelector(`.stat-box[data-stat-index="${k}"]`);
}
function getRole(statBox, role) {
    return statBox ? statBox.querySelector(`[data-role="${role}"]`) : null;
}
const POSSESSION_BOX_INDEX = 6;