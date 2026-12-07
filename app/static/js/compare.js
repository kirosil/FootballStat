window.TeamId_2 = 33;
window.MatchCount_2 = 1;
window.HowShow_2 = 1;
window.WherePlayed_2 = 3;

function save_2(value, teams = window.teamsData) {
    if (window.TeamId_2 != value) window.Is_chage = true;
    window.TeamId_2 = value;
    const img = document.getElementById("team_logo_2");
    img.src = "https://media.api-sports.io/football/teams/" + value + ".png";
    document.getElementById("team_logo_text_2").textContent = teams[value];
}

function save_count_2(value) {
    if (window.MatchCount_2 != value) window.Is_chage = true;
    window.MatchCount_2 = value;
}

function save_how_show_2(value) {
    if (window.HowShow_2 != value) window.Is_chage = true;
    window.HowShow_2 = value;
}

function save_where_played_2(value) {
    if (window.WherePlayed_2 != value) window.Is_chage = true;
    window.WherePlayed_2 = value;
}

window.addEventListener("load", () => {
    save_2(window.TeamId_2);
});

function PutStat(event) {
    const array = JSON.parse(event.detail.xhr.responseText);
    const xhr = event.detail.xhr;
    if (xhr.status != 200) {
        alert(array.detail || "Ошибка запроса");
        return;
    }

    const who_win = array[0];
    const data = array[1];
    const data_2 = array[2];

    let k = 0;
    for (let i = 0; i < 7; i++) {
        if (i < window.AllStatsArray.length) {
            if (window.AllStatsArray[i] == "possession") {
                const statBox = getStatBox(POSSESSION_BOX_INDEX);
                getRole(statBox, 'stat-name').textContent = trans[window.AllStatsArray[i]];
                const v1 = getRole(statBox, 'stat-value-1');
                const v2 = getRole(statBox, 'stat-value-2');
                v1.textContent = data[i] + "%";
                v2.textContent = data_2[i] + "%";
                if (who_win[i] == 0) {
                    v1.style.color = "green"; v2.style.color = "red";
                } else if (who_win[i] == 1) {
                    v1.style.color = "red"; v2.style.color = "green";
                } else {
                    v1.style.color = "yellow"; v2.style.color = "yellow";
                }
                const box = getRole(statBox, 'stat-icon-1');
                if (box.childElementCount == 0) {
                    const img = document.createElement("img");
                    img.src = "/static/images/possession.png";
                    img.className = "stat-icon-compare";
                    box.appendChild(img);
                }
            } else {
                const statName = window.AllStatsArray[i];
                const statBox = getStatBox(k);
                const textDiv = getRole(statBox, 'stat-name');
                const v1 = getRole(statBox, 'stat-value-1');
                const v2 = getRole(statBox, 'stat-value-2');
                const box = getRole(statBox, 'stat-icon-1');

                if (box.childElementCount == 0 || statName != reverse_trans[textDiv.textContent] || window.Is_chage) {
                    v1.textContent = data[i];
                    v2.textContent = data_2[i];
                    if (who_win[i] == 0) {
                        v1.style.color = "green"; v2.style.color = "red";
                    } else if (who_win[i] == 1) {
                        v1.style.color = "red"; v2.style.color = "green";
                    } else {
                        v1.style.color = "yellow"; v2.style.color = "yellow";
                    }
                    textDiv.textContent = trans[statName];

                    if (box.childElementCount != 0) {
                        box.innerHTML = "";
                    }
                    const img = document.createElement("img");
                    img.src = icons[statName];
                    img.className = "stat-icon-compare";
                    box.appendChild(img);
                }
                k++;
            }
        } else {
            const statBox = getStatBox(k);
            getRole(statBox, 'stat-name').textContent = "";
            getRole(statBox, 'stat-value-1').textContent = "";
            getRole(statBox, 'stat-value-2').textContent = "";
            getRole(statBox, 'stat-icon-1').innerHTML = "";
            k++;
        }
    }
    window.Is_chage = false;
}