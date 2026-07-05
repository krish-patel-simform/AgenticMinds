// Small helpers for building ApexCharts configs that pick up the app's live
// CSS custom properties (so charts re-color automatically with the
// palette/theme toggle). Call these INSIDE a useMemo keyed by a
// theme+palette string so they re-run after the <html> attributes change.

export function cssv(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

export function pal() {
  return ['--c1', '--c2', '--c3', '--c4', '--c5', '--c6'].map(cssv);
}

export function baseOptions(type, isDark) {
  const muted = cssv('--muted');
  const border = cssv('--border');
  return {
    chart: { type, fontFamily: 'Plus Jakarta Sans, sans-serif', foreColor: muted, toolbar: { show: false }, animations: { easing: 'easeinout', speed: 600 } },
    grid: { borderColor: border, strokeDashArray: 4, padding: { left: 6, right: 6 } },
    tooltip: { theme: isDark ? 'dark' : 'light' },
    dataLabels: { enabled: false },
    legend: { labels: { colors: muted }, fontSize: '11px', markers: { radius: 4 } },
  };
}
