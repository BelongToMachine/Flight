import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import RecordForm from './components/RecordForm';
import ComparisonGrid from './components/ComparisonGrid';
import SearchSetup from './components/SearchSetup';
import RunDetails from './components/RunDetails';

function App() {
  const [runs, setRuns] = useState([]);
  const [view, setView] = useState('dashboard'); // 'dashboard', 'record', 'compare', 'details'
  const [currentPrompt, setCurrentPrompt] = useState('');
  const [selectedRun, setSelectedRun] = useState(null);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('flight_runs');
    if (saved) {
      try {
        setRuns(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load runs from localStorage');
      }
    }
  }, []);

  // Save to localStorage whenever runs change
  useEffect(() => {
    localStorage.setItem('flight_runs', JSON.stringify(runs));
  }, [runs]);

  const handleAddRun = (newRun) => {
    setRuns([newRun, ...runs]);
    setView('dashboard');
  };

  const handleDeleteRun = (id) => {
    if (window.confirm('Are you sure you want to delete this search run?')) {
      setRuns(runs.filter(r => r.runId !== id));
    }
  };

  const handleViewDetails = (run) => {
    setSelectedRun(run);
    setView('details');
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(runs, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = `flight-comparison-history-${new Date().toISOString().split('T')[0]}.json`;

    let linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleImportAll = (importedData) => {
    if (Array.isArray(importedData)) {
      setRuns([...importedData, ...runs]);
    } else if (importedData.runId) {
      setRuns([importedData, ...runs]);
    }
    alert('Import successful!');
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <nav style={{ display: 'flex', gap: '2rem', marginBottom: '3rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
        <h2
          onClick={() => setView('dashboard')}
          style={{ cursor: 'pointer', opacity: view === 'dashboard' ? 1 : 0.5, fontSize: '1.2rem' }}
        >
          Dashboard
        </h2>
        <h2
          onClick={() => setView('record')}
          style={{ cursor: 'pointer', opacity: view === 'record' ? 1 : 0.5, fontSize: '1.2rem' }}
        >
          Record New
        </h2>
        <h2
          onClick={() => setView('compare')}
          style={{ cursor: 'pointer', opacity: view === 'compare' ? 1 : 0.5, fontSize: '1.2rem' }}
        >
          Comparison
        </h2>
      </nav>

      <main>
        {view === 'dashboard' && (
          <Dashboard
            runs={runs}
            onExport={handleExport}
            onImport={handleImportAll}
            onDeleteRun={handleDeleteRun}
            onViewDetails={handleViewDetails}
          />
        )}

        {view === 'record' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 400px) 1fr', gap: '2rem', alignItems: 'start' }}>
            <SearchSetup onUpdatePrompt={setCurrentPrompt} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div className="card glass">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h3 style={{ margin: 0 }}><span>🤖</span> 2. Export to AI</h3>
                  <button
                    className="btn-primary"
                    style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                    onClick={() => {
                      navigator.clipboard.writeText(currentPrompt);
                      alert('Prompt copied! Now paste it to your AI search assistant.');
                    }}
                  >
                    Copy Prompt
                  </button>
                </div>
                <textarea
                  readOnly
                  style={{
                    width: '100%',
                    height: '150px',
                    fontSize: '0.75rem',
                    background: 'rgba(0,0,0,0.2)',
                    border: '1px solid var(--glass-border)',
                    color: 'var(--text-secondary)',
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    fontFamily: 'monospace'
                  }}
                  value={currentPrompt}
                />
              </div>

              <div className="card glass">
                <h3 style={{ marginBottom: '1rem' }}><span>📥</span> 3. Import Results</h3>
                <RecordForm onAddRun={handleAddRun} />
              </div>
            </div>
          </div>
        )}

        {view === 'compare' && (
          <ComparisonGrid runs={runs} />
        )}

        {view === 'details' && (
          <RunDetails run={selectedRun} onBack={() => setView('dashboard')} />
        )}
      </main>
    </div>
  );
}

export default App;