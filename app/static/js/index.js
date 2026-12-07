

function PutStat(event) {
    const data = JSON.parse(event.detail.xhr.responseText);
    const xhr=event.detail.xhr;
     if(xhr.status!=200)
        {
            alert(<data></data>.detail||"Ошибка запроса")
            return;
        }
    let k = 0;
    for (let i = 0; i < 7; i++) {
        if (i < window.AllStatsArray.length) {
            if (window.AllStatsArray[i] == "possession") {
                document.getElementById("6").textContent = trans[window.AllStatsArray[i]];
                document.getElementById("13").textContent = data[i] + "%";
                const box = document.getElementById("20");
                if (box.childElementCount == 0) {
                    const img = document.createElement("img");
                    img.src = "/static/images/possession.png";
                    img.className = "stat-icon";
                    box.appendChild(img);
                }
            } else {
                const statName = window.AllStatsArray[i];
                const textDiv = document.getElementById(k.toString());
                const box = document.getElementById((k + 14).toString());

                if (box.childElementCount == 0 || statName != reverse_trans[textDiv.textContent] || window.Is_chage) {
                    document.getElementById((k + 7).toString()).textContent = data[i];
                    textDiv.textContent = trans[statName];

                    if (box.childElementCount != 0) {
                        document.getElementById("id_to_remove" + k.toString()).remove();
                    }
                    const img = document.createElement("img");
                    img.src = icons[statName];
                    img.id = "id_to_remove" + k.toString();
                    img.className = "stat-icon";
                    box.appendChild(img);
                }
                k++;
            }
        } else {
            document.getElementById(k.toString()).textContent = "";
            document.getElementById((k + 7).toString()).textContent = "";
            document.getElementById((k + 14).toString()).textContent = "";
            k++;
        }
    }
}