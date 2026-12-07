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

    const who_win = array[0];
    const data = array[1];
    const data_2 = array[2];
    const xhr=event.detail.xhr;
     if(xhr.status!=200)
        {
            alert(array.detail||"Ошибка запроса")
            return;
        }
    let k = 0;
    for (let i = 0; i < 7; i++) {
        if (i < window.AllStatsArray.length) {
            if (window.AllStatsArray[i] == "possession") {
                document.getElementById("6").textContent = trans[window.AllStatsArray[i]];
                document.getElementById("13").textContent = data[i] + "%";
                document.getElementById("27").textContent = data_2[i] + "%";
                if (who_win[i] == 0) {
                    document.getElementById("13").style.color = "green";
                    document.getElementById("27").style.color = "red";
                } else if (who_win[i] == 1) {
                    document.getElementById("13").style.color = "red";
                    document.getElementById("27").style.color = "green";
                } else {
                    document.getElementById("13").style.color = "yellow";
                    document.getElementById("27").style.color = "yellow";
                }
                const box = document.getElementById("20");
                if (box.childElementCount == 0) {
                    const img = document.createElement("img");
                    img.src = "/static/images/possession.png";
                    img.className = "stat-icon-compare";
                    box.appendChild(img);
                }
            } else {
                const statName = window.AllStatsArray[i];
                const textDiv = document.getElementById(k.toString());
                const box = document.getElementById((k + 14).toString());

                if (box.childElementCount == 0 || statName != reverse_trans[textDiv.textContent] || window.Is_chage) {
                    document.getElementById((k + 7).toString()).textContent = data[i];
                    document.getElementById((k + 21).toString()).textContent = data_2[i];
                    if (who_win[i] == 0) {
                        document.getElementById((k + 7).toString()).style.color = "green";
                        document.getElementById((k + 21).toString()).style.color = "red";
                    } else if (who_win[i] == 1) {
                        document.getElementById((k + 7).toString()).style.color = "red";
                        document.getElementById((k + 21).toString()).style.color = "green";
                    } else {
                        document.getElementById((k + 7).toString()).style.color = "yellow";
                        document.getElementById((k + 21).toString()).style.color = "yellow";
                    }
                    textDiv.textContent = trans[statName];

                    if (box.childElementCount != 0) {
                        document.getElementById("id_to_remove" + k.toString()).remove();
                    }
                    const img = document.createElement("img");
                    img.src = icons[statName];
                    img.id = "id_to_remove" + k.toString();
                    img.className = "stat-icon-compare";
                    box.appendChild(img);
                }
                k++;
            }
        } else {
            document.getElementById(k.toString()).textContent = "";
            document.getElementById((k + 7).toString()).textContent = "";
            document.getElementById((k + 21).toString()).textContent = "";
            document.getElementById((k + 14).toString()).textContent = "";
            k++;
        }
    }
    window.Is_chage = false;
}