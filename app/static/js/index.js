

function PutStat(event) {
    const data = JSON.parse(event.detail.xhr.responseText);
    const xhr = event.detail.xhr;
    if (xhr.status != 200) {
        alert(data.detail || "Ошибка запроса");
        return;
    }
    let k = 0;
    for (let i = 0; i < 7; i++) {
        if (i < window.AllStatsArray.length) {
            if (window.AllStatsArray[i] == "possession") {
                const statBox = getStatBox(POSSESSION_BOX_INDEX);
                getRole(statBox, 'stat-name').textContent = trans[window.AllStatsArray[i]];
                getRole(statBox, 'stat-value-1').textContent = data[i] + "%";
                const box = getRole(statBox, 'stat-icon-1');
                if (box.childElementCount == 0) {
                    const img = document.createElement("img");
                    img.src = "/static/images/possession.png";
                    img.className = "stat-icon";
                    box.appendChild(img);
                }
            } else {
                const statName = window.AllStatsArray[i];
                const statBox = getStatBox(k);
                const textDiv = getRole(statBox, 'stat-name');
                const valueDiv = getRole(statBox, 'stat-value-1');
                const box = getRole(statBox, 'stat-icon-1');

                if (box.childElementCount == 0 || statName != reverse_trans[textDiv.textContent] || window.Is_chage) {
                    valueDiv.textContent = data[i];
                    textDiv.textContent = trans[statName];

                    if (box.childElementCount != 0) {
                        box.innerHTML = "";
                    }
                    const img = document.createElement("img");
                    img.src = icons[statName];
                    img.className = "stat-icon";
                    box.appendChild(img);
                }
                k++;
            }
        } else {
            const statBox = getStatBox(k);
            getRole(statBox, 'stat-name').textContent = "";
            getRole(statBox, 'stat-value-1').textContent = "";
            getRole(statBox, 'stat-icon-1').innerHTML = "";
            k++;
        }
    }
}