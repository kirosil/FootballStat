window.AppState = {
    page: "",
    isChanged: false,
    AllStatsSet: new Set(),
    AllStatsArray:[],
    currStat: "",
    teams: [
        { teamId: 33, matchCount: 1, howShow: 1, wherePlayed: 3 },
        { teamId: 33, matchCount: 1, howShow: 1, wherePlayed: 3 },
        { teamId: 33, matchCount: 5, howShow: 1, wherePlayed: 3 }
    ]
};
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

function save(index,value, teams = window.teamsData) {
     const t = window.AppState.teams[index];
    if (t.teamId !== value) window.AppState.isChanged = true;
    t.teamId = value;

    const img = document.getElementById((index === 0||index===2) ? "team_logo" : "team_logo_2");
    img.src = "https://media.api-sports.io/football/teams/" + value + ".png";
    document.getElementById((index === 0||index===2) ? "team_logo_text" : "team_logo_text_2").textContent = teams[value];
}
window.addEventListener("load", () => {
    save(0,window.AppState.teams[0].teamId);
});
function save_count(index,value) {
    const t = window.AppState.teams[index];
    if (t.matchCount !== value) window.AppState.isChanged = true;
    t.matchCount = value;
}

function save_how_show(index,value) {
    const t = window.AppState.teams[index];
    if (t.howShow !== value) window.AppState.isChanged = true;
    t.howShow = value;
}

function save_where_played(index,value) {
    const t = window.AppState.teams[index];
    if (t.wherePlayed !== value) window.AppState.isChanged = true;
    t.wherePlayed = value;
}

function save_stat(value, flag, is_graph=false) {
    if(is_graph)  window.AppState.AllStatsSet.delete(window.AppState.AllStatsArray[0]);
    if (flag) window.AppState.AllStatsSet.add(value);
    else window.AppState.AllStatsSet.delete(value);

    window.AppState.AllStatsArray = [...window.AppState.AllStatsSet];
}
function getStatBox(k) {
    return document.querySelector(`.stat-box[data-stat-index="${k}"]`);
}
function getRole(statBox, role) {
    return statBox ? statBox.querySelector(`[data-role="${role}"]`) : null;
}
const POSSESSION_BOX_INDEX = 6;