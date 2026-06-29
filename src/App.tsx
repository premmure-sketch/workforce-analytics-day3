import { WorkforceDashboard } from './components/WorkforceDashboard';

function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <main style={{ flexGrow: 1 }}>
        <WorkforceDashboard />
      </main>
      
      <footer style={{ 
        textAlign: 'center', 
        padding: '1.5rem', 
        fontSize: '0.85rem', 
        color: 'var(--text-muted)',
        borderTop: '1px solid var(--card-border)',
        marginTop: 'auto',
        background: 'rgba(11, 15, 25, 0.4)'
      }}>
        <p>Workforce Dashboard Showcase • Powered by React custom hooks, useMemo, useCallback, and useRef.</p>
      </footer>
    </div>
  );
}

export default App;
