let myChart = null;

function save_count_comp(value) {
    if (window.MatchCountCompare != value) window.Is_chage = true;
    window.MatchCountCompare = value;
}
function save_stat(value, flag) {
    if (window.CurrStat != "") {
        document.getElementById(window.CurrStat).checked = false;
    }
    if (flag) window.CurrStat = value;
}
function PutStat(event) {

        const ctx = document.getElementById('13').getContext('2d');
        const raw = event.detail.xhr.responseText;
        console.log('raw:', raw);
        const data_ = JSON.parse(raw);
        const xhr=event.detail.xhr;
        if(xhr.status!=200)
        {
            alert(data_.detail||"Ошибка запроса")
            return;
        }
        console.log('labels:', data_[1]);
        console.log('values:', data_[0]);

        if (myChart) {
        myChart.destroy();
        myChart = null;
    }
    myChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: data_[1],
        datasets: [{
          label: trans[window.CurrStat],
          data: data_[0],
          backgroundColor: 'rgba(168, 85, 247, 0.2)',
          borderColor: '#a855f7',
          borderWidth: 2,
          tension: 0.4,
            pointBackgroundColor: '#ffffff'
        }],
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
    }