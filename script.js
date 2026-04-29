var wSel = document.getElementById('w-sel');
var rBtn = document.getElementById('r-btn');
var lCrt, pCrt, bCrt, dCrt;

var mData = {
  'this-week': {
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        steps: [8450, 10200, 12548, 9800, 11050, 13500, 9200],
      acts: {
          labels: ['Walking', 'Running', 'Cycling', 'Swimming', 'Yoga'],
            data: [40, 25, 20, 10, 5],
          colors: ['#ff6b6b', '#51cf66', '#339af0', '#ff922b', '#cc5de8']
        },
      comp: {
          tWeek: [45, 60, 75, 50, 65, 80, 55],
            lWeek: [40, 55, 70, 45, 60, 75, 50]
        },
      hr: {
          labels: ['Peak', 'Cardio', 'Fat Burn', 'Warm Up'],
            data: [15, 30, 40, 15],
          colors: ['#ff6b6b', '#ff922b', '#51cf66', '#748ffc']
        }
  },
    'last-week': {
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        steps: [7800, 9500, 11200, 8600, 9900, 12000, 8500],
      acts: {
          labels: ['Walking', 'Running', 'Cycling', 'Swimming', 'Yoga'],
            data: [45, 20, 18, 12, 5],
          colors: ['#ff6b6b', '#51cf66', '#339af0', '#ff922b', '#cc5de8']
        },
      comp: {
          tWeek: [40, 55, 70, 45, 60, 75, 50],
            lWeek: [35, 50, 65, 40, 55, 70, 45]
        },
      hr: {
          labels: ['Peak', 'Cardio', 'Fat Burn', 'Warm Up'],
            data: [12, 28, 45, 15],
          colors: ['#ff6b6b', '#ff922b', '#51cf66', '#748ffc']
        }
  },
    'two-weeks-ago': {
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        steps: [7200, 8800, 10500, 8000, 9200, 11000, 7800],
      acts: {
          labels: ['Walking', 'Running', 'Cycling', 'Swimming', 'Yoga'],
            data: [50, 18, 15, 10, 7],
          colors: ['#ff6b6b', '#51cf66', '#339af0', '#ff922b', '#cc5de8']
        },
      comp: {
          tWeek: [35, 50, 65, 40, 55, 70, 45],
            lWeek: [30, 45, 60, 35, 50, 65, 40]
        },
      hr: {
          labels: ['Peak', 'Cardio', 'Fat Burn', 'Warm Up'],
            data: [10, 25, 50, 15],
          colors: ['#ff6b6b', '#ff922b', '#51cf66', '#748ffc']
        }
  }
};

function updSts(wk) {
  var d = mData[wk];
    var sts = 0;
  for(var i=0; i<d.steps.length; i++) {
      sts = sts + d.steps[i];
    }
  var avg = Math.round(sts / 7);
    var cal = Math.round(sts * 0.04);
  var act = Math.round(sts * 0.0007);
    
  document.getElementById('sv-1').textContent = avg.toLocaleString();
    document.getElementById('sv-2').textContent = cal.toLocaleString();
  document.getElementById('sv-3').textContent = Math.floor(act / 60) + "h " + (act % 60) + "m";
    
  var pct = Math.min(100, Math.round((avg / 10000) * 100));
    document.getElementById('sv-4').textContent = pct + "%";
}

function initLin(wk) {
  var ctx = document.getElementById('l-crt').getContext('2d');
    var d = mData[wk];
    
  if (lCrt) lCrt.destroy();
    
  lCrt = new Chart(ctx, {
      type: 'line',
        data: {
          labels: d.days,
            datasets: [{
              label: 'Steps',
                data: d.steps,
              borderColor: '#4dabf7',
                backgroundColor: 'rgba(77, 171, 247, 0.2)',
              fill: true,
                tension: 0.3
          }]
        },
      options: { responsive: true, maintainAspectRatio: false }
    });
}

function initPie(wk) {
  var ctx = document.getElementById('p-crt').getContext('2d');
    var d = mData[wk].acts;
    
  if (pCrt) pCrt.destroy();
    
  pCrt = new Chart(ctx, {
      type: 'pie',
        data: {
          labels: d.labels,
            datasets: [{
              data: d.data,
                backgroundColor: d.colors
          }]
        },
      options: { 
          responsive: true, maintainAspectRatio: false,
            plugins: {
              tooltip: {
                  callbacks: {
                      label: function(ctx) {
                          return ctx.label + ": " + ctx.raw + "%";
                        }
                    }
                }
            }
        }
    });
}

function initBar(wk) {
  var ctx = document.getElementById('b-crt').getContext('2d');
    var d = mData[wk].comp;
    
  if (bCrt) bCrt.destroy();
    
  bCrt = new Chart(ctx, {
      type: 'bar',
        data: {
          labels: mData[wk].days,
            datasets: [
              { label: 'This Week', data: d.tWeek, backgroundColor: '#ff922b' },
                { label: 'Last Week', data: d.lWeek, backgroundColor: '#748ffc' }
          ]
        },
      options: { responsive: true, maintainAspectRatio: false }
    });
}

function initDgh(wk) {
  var ctx = document.getElementById('d-crt').getContext('2d');
    var d = mData[wk].hr;
    
  if (dCrt) dCrt.destroy();
    
  dCrt = new Chart(ctx, {
      type: 'doughnut',
        data: {
          labels: d.labels,
            datasets: [{
              data: d.data,
                backgroundColor: d.colors
          }]
        },
      options: { 
          responsive: true, maintainAspectRatio: false, cutout: '65%',
            plugins: {
              tooltip: {
                  callbacks: {
                      label: function(ctx) {
                          return ctx.label + ": " + ctx.raw + "%";
                        }
                    }
                }
            }
        }
    });
}

function updCrts(wk) {
  initLin(wk);
    initPie(wk);
  initBar(wk);
    initDgh(wk);
  updSts(wk)
}

wSel.addEventListener('change', function() {
  updCrts(this.value);
});

rBtn.addEventListener('click', function() {
  this.textContent = 'Loading...';
    var btn = this;
  setTimeout(function() {
      btn.textContent = 'Refresh Data';
        updCrts(wSel.value);
    }, 600)
});

window.onload = function() {
  updCrts('this-week');
}