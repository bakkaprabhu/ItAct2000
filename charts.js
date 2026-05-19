/* =========================================================
   CYBERLEX — CHARTS (Chart.js)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Chart.js Global Defaults ── */
  Chart.defaults.color = '#6a9ab5';
  Chart.defaults.font.family = "'Share Tech Mono', monospace";
  Chart.defaults.font.size = 10;

  const CYAN   = 'rgba(0,245,255,';
  const RED    = 'rgba(255,45,85,';
  const AMBER  = 'rgba(255,184,0,';
  const GREEN  = 'rgba(0,255,136,';
  const PURPLE = 'rgba(189,0,255,';

  /* ── Data prep from OFFENCES_DATA ── */
  function parseYears(str) {
    if (!str) return 0;
    if (str.toLowerCase().includes('life')) return 25;
    const match = str.match(/(\d+)/);
    return match ? parseInt(match[1]) : 0;
  }
  function parseFine(str) {
    if (!str) return 0;
    const match = str.match(/(\d+(?:\.\d+)?)/);
    return match ? parseFloat(match[1]) : 0;
  }

  /* Top 10 by jail term */
  const sorted = [...OFFENCES_DATA]
    .map(o => ({ label: o.title.substring(0, 20), years: parseYears(o.imprisonment), fine: parseFine(o.fine), severity: o.severity }))
    .sort((a, b) => b.years - a.years)
    .slice(0, 10);

  const jailLabels = sorted.map(o => o.label);
  const jailData   = sorted.map(o => o.years);
  const jailColors = sorted.map(o => ({
    critical: RED   + '0.8)',
    high:     AMBER + '0.8)',
    medium:   CYAN  + '0.8)',
    low:      GREEN + '0.8)'
  }[o.severity] || CYAN + '0.8)'));

  /* ── CHART 1: Jail Terms ── */
  const ctx1 = document.getElementById('chart-jail');
  if (ctx1) {
    new Chart(ctx1, {
      type: 'bar',
      data: {
        labels: jailLabels,
        datasets: [{
          label: 'Max Imprisonment (Years)',
          data: jailData,
          backgroundColor: jailColors,
          borderColor: jailColors.map(c => c.replace('0.8)', '1)')),
          borderWidth: 1,
          borderRadius: 4
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(7,24,40,0.95)',
            borderColor: 'rgba(0,245,255,0.3)',
            borderWidth: 1,
            callbacks: {
              label: ctx => `  ${ctx.parsed.x === 25 ? 'Life' : ctx.parsed.x + ' Years'}`
            }
          }
        },
        scales: {
          x: {
            grid:  { color: 'rgba(0,245,255,0.06)' },
            ticks: { color: '#6a9ab5' },
            title: { display: true, text: 'Years (25 = Life)', color: '#6a9ab5' }
          },
          y: {
            grid:  { color: 'rgba(0,245,255,0.04)' },
            ticks: { color: '#c8e6f5', font: { size: 9 } }
          }
        }
      }
    });
  }

  /* Top fines */
  const fineSorted = [...OFFENCES_DATA]
    .map(o => ({ label: o.title.substring(0, 22), fine: parseFine(o.fine) }))
    .filter(o => o.fine > 0)
    .sort((a, b) => b.fine - a.fine)
    .slice(0, 8);

  /* ── CHART 2: Fines ── */
  const ctx2 = document.getElementById('chart-fines');
  if (ctx2) {
    new Chart(ctx2, {
      type: 'bar',
      data: {
        labels: fineSorted.map(o => o.label),
        datasets: [{
          label: 'Fine (₹ Lakhs)',
          data: fineSorted.map(o => o.fine),
          backgroundColor: fineSorted.map((_, i) => {
            const grad = [
              CYAN + '0.8)', CYAN + '0.7)', AMBER + '0.8)',
              AMBER + '0.7)', RED + '0.7)', RED + '0.6)',
              PURPLE + '0.7)', GREEN + '0.7)'
            ];
            return grad[i % grad.length];
          }),
          borderRadius: 4,
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(7,24,40,0.95)',
            borderColor: 'rgba(0,245,255,0.3)',
            borderWidth: 1,
            callbacks: {
              label: ctx => `  ₹${ctx.parsed.y} Lakhs`
            }
          }
        },
        scales: {
          x: {
            grid:  { color: 'rgba(0,245,255,0.04)' },
            ticks: { color: '#c8e6f5', font: { size: 9 }, maxRotation: 45 }
          },
          y: {
            grid:  { color: 'rgba(0,245,255,0.06)' },
            ticks: { color: '#6a9ab5' },
            title: { display: true, text: '₹ Lakhs', color: '#6a9ab5' }
          }
        }
      }
    });
  }

  /* Category distribution */
  const catMap = {};
  OFFENCES_DATA.forEach(o => {
    catMap[o.category] = (catMap[o.category] || 0) + 1;
  });
  const catLabels = Object.keys(catMap).map(k => k.charAt(0).toUpperCase() + k.slice(1));
  const catData   = Object.values(catMap);
  const catColors = [
    CYAN + '0.8)', RED + '0.8)', AMBER + '0.8)',
    GREEN + '0.8)', PURPLE + '0.8)', 'rgba(255,100,0,0.8)', 'rgba(0,100,255,0.8)'
  ];

  /* ── CHART 3: Category Doughnut ── */
  const ctx3 = document.getElementById('chart-category');
  if (ctx3) {
    new Chart(ctx3, {
      type: 'doughnut',
      data: {
        labels: catLabels,
        datasets: [{
          data: catData,
          backgroundColor: catColors,
          borderColor: catColors.map(c => c.replace('0.8)', '1)')),
          borderWidth: 2,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        cutout: '60%',
        plugins: {
          legend: {
            display: true,
            position: 'bottom',
            labels: { color: '#6a9ab5', padding: 10, font: { size: 9 } }
          },
          tooltip: {
            backgroundColor: 'rgba(7,24,40,0.95)',
            borderColor: 'rgba(0,245,255,0.3)',
            borderWidth: 1,
            callbacks: {
              label: ctx => `  ${ctx.label}: ${ctx.parsed} offences`
            }
          }
        }
      }
    });
  }

  /* Bailable vs Non-Bailable */
  const bailCount    = OFFENCES_DATA.filter(o => o.bailable).length;
  const nonBailCount = OFFENCES_DATA.length - bailCount;

  /* ── CHART 4: Bailable Pie ── */
  const ctx4 = document.getElementById('chart-bail');
  if (ctx4) {
    new Chart(ctx4, {
      type: 'pie',
      data: {
        labels: ['Bailable', 'Non-Bailable'],
        datasets: [{
          data: [bailCount, nonBailCount],
          backgroundColor: [GREEN + '0.8)', RED + '0.8)'],
          borderColor: [GREEN + '1)', RED + '1)'],
          borderWidth: 2,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: true,
            position: 'bottom',
            labels: { color: '#6a9ab5', padding: 16, font: { size: 11 } }
          },
          tooltip: {
            backgroundColor: 'rgba(7,24,40,0.95)',
            borderColor: 'rgba(0,245,255,0.3)',
            borderWidth: 1,
            callbacks: {
              label: ctx => `  ${ctx.label}: ${ctx.parsed} offences (${Math.round(ctx.parsed/OFFENCES_DATA.length*100)}%)`
            }
          }
        }
      }
    });
  }
});
