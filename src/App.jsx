import React, { useEffect, useRef, useState } from 'react';
import TopNav from './components/TopNav.jsx';
import Sidebar from './components/Sidebar.jsx';
import JobWizardModal from './components/JobWizardModal.jsx';
import ToastStack from './components/ToastStack.jsx';

import Dashboard from './pages/Dashboard.jsx';
import Jobs from './pages/Jobs.jsx';
import Candidates from './pages/Candidates.jsx';
import Interviews from './pages/Interviews.jsx';
import Reports from './pages/Reports.jsx';
import Review from './pages/Review.jsx';
import Pipeline from './pages/Pipeline.jsx';
import CalendarPage from './pages/Calendar.jsx';
import Analytics from './pages/Analytics.jsx';
import TeamActivity from './pages/TeamActivity.jsx';
import Notifications from './pages/Notifications.jsx';
import Settings from './pages/Settings.jsx';

const CRUMB = {
  dashboard: 'Dashboard', jobs: 'Job Openings', candidates: 'Candidates', interviews: 'AI Interviews',
  reports: 'Interview Reports', review: 'Review Queue', pipeline: 'Hiring Pipeline', calendar: 'Calendar',
  analytics: 'Analytics', activity: 'Team Activity', notifications: 'Notifications', settings: 'Settings',
};

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [palette, setPalette] = useState('brand'); // 'brand' | 'enterprise'
  const [dark, setDark] = useState(false);
  const [wizardOpen, setWizardOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [deepLinkReportId, setDeepLinkReportId] = useState(null);
  const toastId = useRef(0);

  // Apply the palette/theme as data-attributes on <html> — every color in
  // styles/tokens.css is scoped to these attribute combinations.
  useEffect(() => {
    document.documentElement.setAttribute('data-palette', palette);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [palette, dark]);

  const toast = (icon, title, body) => {
    const id = ++toastId.current;
    setToasts((ts) => [...ts, { id, icon, title, body, color: 'var(--primary)' }]);
    setTimeout(() => setToasts((ts) => ts.filter((t) => t.id !== id)), 3200);
  };

  const goPage = (p) => { setPage(p); window.scrollTo(0, 0); };
  const openReport = (id) => { setDeepLinkReportId(id); goPage('report-jump'); };

  // Reports owns its own list/detail sub-view; to deep-link into a specific
  // report from Dashboard/Review/Candidates we route through a tiny
  // pass-through page id and immediately hand off to Reports with the id.
  useEffect(() => {
    if (page === 'report-jump') {
      goPage('reports');
    }
  }, [page]);

  const openWizard = () => setWizardOpen(true);
  const closeWizard = () => setWizardOpen(false);
  const publishJob = () => {
    setWizardOpen(false);
    goPage('jobs');
    toast('✅', 'Position published', 'Senior Backend Engineer is now live.');
  };

  const themeKey = `${palette}-${dark ? 'dark' : 'light'}`;

  const pages = {
    dashboard: <Dashboard onOpenWizard={openWizard} onGoPipeline={() => goPage('pipeline')} onGoReview={() => goPage('review')} onGoCalendar={() => goPage('calendar')} onOpenReport={openReport} themeKey={themeKey} />,
    jobs: <Jobs onOpenWizard={openWizard} onGoCandidates={() => goPage('candidates')} />,
    candidates: <Candidates onOpenReport={openReport} />,
    interviews: <Interviews onOpenReport={openReport} />,
    reports: <Reports initialReportId={deepLinkReportId} themeKey={themeKey} toast={toast} />,
    review: <Review onOpenReport={openReport} toast={toast} />,
    pipeline: <Pipeline toast={toast} />,
    calendar: <CalendarPage />,
    analytics: <Analytics themeKey={themeKey} toast={toast} />,
    activity: <TeamActivity />,
    notifications: <Notifications />,
    settings: <Settings togglePalette={() => setPalette((p) => (p === 'brand' ? 'enterprise' : 'brand'))} toast={toast} />,
  };

  const activePage = page === 'report-jump' ? 'reports' : page;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <TopNav
        paletteLabel={palette === 'brand' ? 'Brand' : 'Enterprise'}
        themeIcon={dark ? '☀️' : '🌙'}
        togglePalette={() => setPalette((p) => (p === 'brand' ? 'enterprise' : 'brand'))}
        toggleDark={() => setDark((d) => !d)}
        onNavigate={goPage}
      />
      <Sidebar page={activePage} onNavigate={goPage} />

      <main id="sr-main" style={{ marginLeft: 236, paddingTop: 58, minHeight: '100vh' }}>
        <div style={{ padding: '26px 32px 60px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, color: 'var(--muted)', marginBottom: 14 }}>
            <span style={{ cursor: 'pointer', fontWeight: 600 }} onClick={() => goPage('dashboard')}>Simform</span>
            <span style={{ color: 'var(--subtle)' }}>/</span>
            <span style={{ color: 'var(--text-2)', fontWeight: 700 }}>{CRUMB[activePage] || ''}</span>
          </div>

          {pages[activePage]}
        </div>
      </main>

      {wizardOpen && <JobWizardModal onClose={closeWizard} onPublish={publishJob} />}
      <ToastStack toasts={toasts} />
    </div>
  );
}
