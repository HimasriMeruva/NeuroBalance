/* ============================================================
   NeuroBalance — Analytics Logic
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  if (!Auth.requireAuth()) return;
  initCharts(7);
  renderWeeklySummary();
});

function updateCharts(days) { initCharts(parseInt(days)); }

function generateData(days, base, variance, trend = 0) {
  return Array.from({length: days}, (_, i) => {
    const t = trend * i / days;
    return Math.max(0, parseFloat((base + t + (Math.random() - 0.5) * variance).toFixed(1)));
  });
}

function getLabels(days) {
  return Array.from({length: days}, (_, i) => {
    const d = new Date(Date.now() - (days - 1 - i) * 86400000);
    if (days <= 7) return d.toLocaleDateString('en-US', {weekday: 'short'});
    if (days <= 30) return d.toLocaleDateString('en-US', {month: 'short', day: 'numeric'});
    return d.toLocaleDateString('en-US', {month: 'short', day: 'numeric'});
  });
}

const chartInstances = {};

function createOrUpdate(id, config) {
  if (chartInstances[id]) chartInstances[id].destroy();
  chartInstances[id] = new Chart(document.getElementById(id).getContext('2d'), config);
}

const baseOptions = {
  responsive: true,
  plugins: { legend: { labels: { color: '#94A3B8', font: { size: 11 } } } },
  scales: {
    x: { ticks: { color: '#94A3B8', maxTicksLimit: 8 }, grid: { color: 'rgba(255,255,255,0.04)' } },
    y: { ticks: { color: '#94A3B8' }, grid: { color: 'rgba(255,255,255,0.04)' } }
  }
};

function initCharts(days) {
  const labels = getLabels(days);

  // Trend chart
  createOrUpdate('trendChart', {
    type: 'line',
    data: {
      labels,
      datasets: [
        { label: 'Screen Time (h)', data: generateData(days, 7, 2, -2), borderColor: '#EF4444', backgroundColor: 'rgba(239,68,68,0.08)', fill: true, tension: 0.4, yAxisID: 'y' },
        { label: 'Recovery Score', data: generateData(days, 55, 10, 20), borderColor: '#10B981', backgroundColor: 'rgba(16,185,129,0.08)', fill: true, tension: 0.4, yAxisID: 'y2' },
        { label: 'Wellness Score', data: generateData(days, 60, 8, 15), borderColor: '#6366F1', fill: false, tension: 0.4, yAxisID: 'y2' }
      ]
    },
    options: { ...baseOptions, interaction: { mode: 'index', intersect: false },
      scales: {
        x: { ticks: { color: '#94A3B8', maxTicksLimit: 8 }, grid: { color: 'rgba(255,255,255,0.04)' } },
        y: { ticks: { color: '#94A3B8', callback: v => v + 'h' }, grid: { color: 'rgba(255,255,255,0.04)' }, title: { display: true, text: 'Hours', color: '#94A3B8' } },
        y2: { position: 'right', ticks: { color: '#94A3B8' }, grid: { display: false }, title: { display: true, text: 'Score', color: '#94A3B8' } }
      }
    }
  });

  // Sleep chart
  createOrUpdate('sleepChart', {
    type: 'bar',
    data: {
      labels: getLabels(7),
      datasets: [
        { label: 'Sleep (h)', data: generateData(7, 7, 1.5), backgroundColor: 'rgba(6,182,212,0.6)', borderRadius: 6, yAxisID: 'y' },
        { label: 'Quality', data: generateData(7, 75, 15), type: 'line', borderColor: '#818CF8', fill: false, tension: 0.4, yAxisID: 'y2', pointRadius: 4 }
      ]
    },
    options: { ...baseOptions,
      scales: {
        x: { ticks: { color: '#94A3B8' }, grid: { color: 'rgba(255,255,255,0.04)' } },
        y: { ticks: { color: '#94A3B8', callback: v => v + 'h' }, grid: { color: 'rgba(255,255,255,0.04)' } },
        y2: { position: 'right', min: 0, max: 100, ticks: { color: '#94A3B8' }, grid: { display: false } }
      }
    }
  });

  // Productivity chart
  createOrUpdate('productivityChart', {
    type: 'bar',
    data: {
      labels: getLabels(days <= 14 ? days : 14),
      datasets: [{
        label: 'Productivity Index',
        data: generateData(days <= 14 ? days : 14, 60, 20, 15),
        backgroundColor: (ctx) => {
          const v = ctx.raw;
          return v > 70 ? 'rgba(16,185,129,0.7)' : v > 50 ? 'rgba(245,158,11,0.7)' : 'rgba(239,68,68,0.7)';
        },
        borderRadius: 6
      }]
    },
    options: { ...baseOptions, scales: { x: { ticks: { color: '#94A3B8', maxTicksLimit: 7 }, grid: { color: 'rgba(255,255,255,0.04)' } }, y: { min: 0, max: 100, ticks: { color: '#94A3B8' }, grid: { color: 'rgba(255,255,255,0.04)' } } } }
  });

  // App usage
  createOrUpdate('appUsageChart', {
    type: 'doughnut',
    data: {
      labels: ['Social Media', 'Gaming', 'Productivity', 'Entertainment', 'Browser', 'Other'],
      datasets: [{ data: [30, 18, 20, 15, 10, 7], backgroundColor: ['#6366F1','#EF4444','#10B981','#F59E0B','#06B6D4','#94A3B8'], borderWidth: 0, hoverOffset: 8 }]
    },
    options: { responsive: true, plugins: { legend: { position: 'right', labels: { color: '#94A3B8', font: { size: 11 }, padding: 10 } } }, cutout: '60%' }
  });

  // Correlation
  createOrUpdate('correlationChart', {
    type: 'scatter',
    data: {
      datasets: [{
        label: 'Screen Time vs Mood',
        data: Array.from({length: 30}, () => ({ x: parseFloat((2 + Math.random() * 8).toFixed(1)), y: parseFloat((1 + Math.random() * 4).toFixed(1)) })).sort((a, b) => a.x - b.x),
        backgroundColor: 'rgba(99,102,241,0.6)',
        pointRadius: 5,
        pointHoverRadius: 7
      }]
    },
    options: { ...baseOptions,
      scales: {
        x: { title: { display: true, text: 'Daily Screen Time (hours)', color: '#94A3B8' }, ticks: { color: '#94A3B8' }, grid: { color: 'rgba(255,255,255,0.04)' } },
        y: { title: { display: true, text: 'Mood Score (1-5)', color: '#94A3B8' }, min: 0, max: 6, ticks: { color: '#94A3B8' }, grid: { color: 'rgba(255,255,255,0.04)' } }
      }
    }
  });

  // Social interactions
  createOrUpdate('socialChart', {
    type: 'radar',
    data: {
      labels: ['In-Person', 'Online', 'Phone Calls', 'Video Chat', 'Messaging', 'Social Media'],
      datasets: [
        { label: 'This Month', data: [7, 4, 6, 3, 8, 9], borderColor: '#6366F1', backgroundColor: 'rgba(99,102,241,0.15)', pointBackgroundColor: '#6366F1' },
        { label: 'Last Month', data: [4, 7, 4, 5, 9, 10], borderColor: '#EF4444', backgroundColor: 'rgba(239,68,68,0.08)', pointBackgroundColor: '#EF4444' }
      ]
    },
    options: { responsive: true, plugins: { legend: { labels: { color: '#94A3B8' } } }, scales: { r: { ticks: { color: '#94A3B8', backdropColor: 'transparent' }, grid: { color: 'rgba(255,255,255,0.08)' }, pointLabels: { color: '#94A3B8', font: { size: 11 } } } } }
  });
}

function renderWeeklySummary() {
  const items = [
    { icon: '📱', label: 'Avg Daily Screen Time', value: '5.4h', change: '↓ 0.8h from last week', pos: true },
    { icon: '🎯', label: 'Focus Sessions', value: '12', change: '↑ 3 from last week', pos: true },
    { icon: '😊', label: 'Positive Mood Days', value: '5/7', change: '↑ 2 days', pos: true },
    { icon: '😴', label: 'Avg Sleep Duration', value: '7.5h', change: '↑ 30min improvement', pos: true },
    { icon: '📚', label: 'Journal Entries', value: '6', change: '↑ 2 entries', pos: true },
    { icon: '✅', label: 'Missions Completed', value: '18/35', change: '51% completion rate', pos: false }
  ];
  document.getElementById('weekly-summary-list').innerHTML = items.map(item => `
    <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border);">
      <span style="font-size:1.3rem;">${item.icon}</span>
      <div style="flex:1;">
        <div style="font-size:0.8rem;color:var(--text-muted);">${item.label}</div>
        <div style="font-size:0.95rem;font-weight:700;color:var(--text);">${item.value}</div>
      </div>
      <span style="font-size:0.75rem;color:${item.pos ? 'var(--accent)' : 'var(--warning)'};">${item.change}</span>
    </div>
  `).join('');
}
