window.addEventListener("load", () => {
    save(1,window.AppState.teams[1].teamId);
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
        if (i < window.AppState.AllStatsArray.length) {
            if (window.AppState.AllStatsArray[i] == "possession") {
                const statBox = getStatBox(POSSESSION_BOX_INDEX);
                getRole(statBox, 'stat-name').textContent = trans[window.AppState.AllStatsArray[i]];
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
                const statName = window.AppState.AllStatsArray[i];
                const statBox = getStatBox(k);
                const textDiv = getRole(statBox, 'stat-name');
                const v1 = getRole(statBox, 'stat-value-1');
                const v2 = getRole(statBox, 'stat-value-2');
                const box = getRole(statBox, 'stat-icon-1');

                if (box.childElementCount == 0 || statName != reverse_trans[textDiv.textContent] || window.AppState.isChanged) {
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
    window.AppState.isChanged = false;
}