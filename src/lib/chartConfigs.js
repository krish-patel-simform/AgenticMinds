import { cssv, pal, baseOptions } from './charts.js';

// Each builder returns { id, type, height, series, options } shapes ready to
// spread into <Chart type={} height={} series={} options={} />.
// Called inside a useMemo keyed by `${palette}-${theme}` in the page so the
// colors re-read from CSS custom properties whenever the theme changes.

export function buildDashboardCharts() {
  const p = pal();
  const muted = cssv('--muted');
  const surface = cssv('--surface');

  const funnel = {
    id: 'funnel',
    type: 'bar',
    height: 270,
    series: [{ name: 'Candidates', data: [142, 98, 71, 54, 33, 14] }],
    options: {
      ...baseOptions('bar'),
      colors: [p[0], p[5], p[2], p[4], p[1], p[3]],
      plotOptions: { bar: { horizontal: true, borderRadius: 6, barHeight: '62%', distributed: true } },
      legend: { show: false },
      xaxis: { categories: ['Applied', 'Resume Screen', 'Scheduled', 'Interviewed', 'Reviewed', 'Shortlisted'], labels: { style: { fontSize: '11px' } } },
      dataLabels: { enabled: true, style: { colors: ['#fff'], fontWeight: 700, fontSize: '11px' } },
    },
  };

  const pipeline = {
    id: 'pipeline',
    type: 'donut',
    height: 270,
    series: [142, 71, 54, 33, 14, 12],
    options: {
      ...baseOptions('donut'),
      labels: ['Applied', 'Scheduled', 'Interviewed', 'Reviewed', 'Shortlisted', 'Rejected'],
      colors: [p[4], p[2], p[0], p[5], p[3], p[1]],
      plotOptions: { pie: { donut: { size: '68%', labels: { show: true, total: { show: true, label: 'Total', fontSize: '12px', color: muted, formatter: () => '326' }, value: { fontSize: '22px', fontWeight: 800, color: cssv('--text') } } } } },
      legend: { position: 'bottom', fontSize: '10.5px' },
      stroke: { width: 2, colors: [surface] },
    },
  };

  const trend = {
    id: 'trend',
    type: 'area',
    height: 200,
    series: [{ name: 'Completed', data: [4, 7, 5, 9, 11, 8, 14] }, { name: 'Scheduled', data: [6, 9, 8, 12, 14, 11, 17] }],
    options: {
      ...baseOptions('area'),
      colors: [p[0], p[2]],
      stroke: { curve: 'smooth', width: 2.5 },
      fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.32, opacityTo: 0.03 } },
      xaxis: { categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], labels: { style: { fontSize: '10px' } } },
      legend: { position: 'top', horizontalAlign: 'right' },
    },
  };

  const skills = {
    id: 'skills',
    type: 'bar',
    height: 200,
    series: [{ name: 'Candidates', data: [38, 29, 24, 19, 15, 11] }],
    options: {
      ...baseOptions('bar'),
      colors: [p[0], p[2], p[3], p[4], p[5], p[1]],
      plotOptions: { bar: { borderRadius: 5, columnWidth: '54%', distributed: true } },
      legend: { show: false },
      xaxis: { categories: ['Python', 'React', 'DevOps', 'Data', 'QA', 'Design'], labels: { style: { fontSize: '10px' } } },
    },
  };

  const source = {
    id: 'source',
    type: 'donut',
    height: 200,
    series: [48, 22, 18, 12],
    options: {
      ...baseOptions('donut'),
      labels: ['Careers Page', 'LinkedIn', 'Referral', 'Imported'],
      colors: [p[0], p[2], p[3], p[4]],
      legend: { position: 'bottom', fontSize: '10px' },
      plotOptions: { pie: { donut: { size: '62%' } } },
      stroke: { width: 2, colors: [surface] },
    },
  };

  return { funnel, pipeline, trend, skills, source };
}

export function buildAnalyticsCharts() {
  const p = pal();
  const muted = cssv('--muted');

  const tth = {
    id: 'a-tth', type: 'line', height: 230,
    series: [{ name: 'Time to Shortlist (days)', data: [6, 5, 5, 4, 4, 3] }, { name: 'Time to Hire (days)', data: [21, 20, 19, 18, 17, 15] }],
    options: { ...baseOptions('line'), colors: [p[2], p[0]], stroke: { curve: 'smooth', width: 2.5 }, xaxis: { categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], labels: { style: { fontSize: '10.5px' } } }, legend: { position: 'top', horizontalAlign: 'right', fontSize: '11px' }, markers: { size: 3 } },
  };

  const workload = {
    id: 'a-workload', type: 'bar', height: 230,
    series: [{ name: 'Reviewed', data: [62, 54, 48] }],
    options: { ...baseOptions('bar'), colors: [p[0]], plotOptions: { bar: { horizontal: true, borderRadius: 6, barHeight: '46%' } }, xaxis: { categories: ['Priya Menon', 'Gwen Fernandes', 'Aditi Kapoor'], labels: { style: { fontSize: '11px' } } } },
  };

  const accuracy = {
    id: 'a-accuracy', type: 'donut', height: 230,
    series: [84, 16],
    options: {
      ...baseOptions('donut'),
      labels: ['AI ↔ Recruiter agree', 'Recruiter overrode'],
      colors: [p[3], p[1]],
      legend: { position: 'bottom', fontSize: '10.5px' },
      plotOptions: { pie: { donut: { size: '68%', labels: { show: true, total: { show: true, label: 'Accuracy', fontSize: '11px', color: muted, formatter: () => '84%' }, value: { fontSize: '20px', fontWeight: 800, color: cssv('--text') } } } } },
      stroke: { width: 2, colors: [cssv('--surface')] },
    },
  };

  const dropoff = {
    id: 'a-dropoff', type: 'bar', height: 230,
    series: [{ name: 'Candidates', data: [326, 288, 184, 151] }],
    options: { ...baseOptions('bar'), colors: [p[0], p[2], p[4], p[1]], plotOptions: { bar: { borderRadius: 6, columnWidth: '52%', distributed: true } }, legend: { show: false }, xaxis: { categories: ['Invited', 'Started Call', 'Completed Call', 'Reviewed'], labels: { style: { fontSize: '10.5px' } } }, dataLabels: { enabled: true, style: { colors: ['#fff'], fontWeight: 700, fontSize: '11px' } } },
  };

  const skills = {
    id: 'a-skills', type: 'bar', height: 230,
    series: [{ name: 'Mentions', data: [86, 71, 58, 49, 42, 35] }],
    options: { ...baseOptions('bar'), colors: [p[0], p[2], p[3], p[4], p[5], p[1]], plotOptions: { bar: { horizontal: true, borderRadius: 6, barHeight: '60%', distributed: true } }, legend: { show: false }, xaxis: { categories: ['React', 'Python', 'Kubernetes', 'SQL', 'TypeScript', 'ML'], labels: { style: { fontSize: '11px' } } } },
  };

  const quality = {
    id: 'a-quality', type: 'area', height: 230,
    series: [{ name: 'Avg AI Score', data: [6.8, 6.9, 7.0, 7.2, 7.3, 7.4] }],
    options: { ...baseOptions('area'), colors: [p[3]], stroke: { curve: 'smooth', width: 2.5 }, fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.32, opacityTo: 0.03 } }, xaxis: { categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], labels: { style: { fontSize: '10.5px' } } }, yaxis: { min: 5, max: 10 } },
  };

  return { tth, workload, accuracy, dropoff, skills, quality };
}

export function buildRadarChart(competencies) {
  const p = pal();
  return {
    id: 'radar', type: 'radar', height: 300,
    series: [{ name: 'Score', data: competencies.map((c) => c.score) }],
    options: {
      ...baseOptions('radar'),
      colors: [p[0]],
      xaxis: { categories: competencies.map((c) => c.label), labels: { style: { fontSize: '10.5px', colors: Array(competencies.length).fill(cssv('--muted')) } } },
      yaxis: { show: false, max: 10, min: 0 },
      markers: { size: 4, colors: [p[0]] },
      fill: { opacity: 0.18 },
      stroke: { width: 2 },
      plotOptions: { radar: { polygons: { strokeColors: cssv('--border'), connectorColors: cssv('--border') } } },
    },
  };
}
