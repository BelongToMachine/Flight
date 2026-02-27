import React from 'react';
import { formatPrice } from '../utils/formatter';

const Dashboard = ({ runs, onExport, onImport, onDeleteRun, onViewDetails }) => {
    const getBestPrice = (run) => {
        if (run.type === 'round-trip') {
            if (!run.roundTrips || run.roundTrips.length === 0) return 'N/A';
            const prices = run.roundTrips.map(f => f.price);
            return formatPrice(Math.min(...prices));
        } else {
            if (!run.flights || run.flights.length === 0) return 'N/A';
            const prices = run.flights.map(f => f.price);
            return formatPrice(Math.min(...prices));
        }
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target.result);
                onImport(data);
            } catch (err) {
                alert('Failed to parse JSON file.');
            }
        };
        reader.readAsText(file);
    };

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1 style={{ fontSize: '2rem' }}>Flight History</h1>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <label className="btn-secondary" style={{ display: 'inline-block', cursor: 'pointer' }}>
                        Import File
                        <input type="file" style={{ display: 'none' }} onChange={handleFileUpload} accept=".json" />
                    </label>
                    <button className="btn-primary" onClick={onExport} disabled={runs.length === 0}>
                        Export All (.json)
                    </button>
                </div>
            </header>

            {runs.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem', borderStyle: 'dashed' }}>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                        No search runs recorded yet. Start by importing a JSON result or loading a template.
                    </p>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
                    {runs.map((run) => (
                        <div key={run.runId} className="card" style={{ position: 'relative' }}>
                            <button
                                onClick={() => onDeleteRun(run.runId)}
                                style={{
                                    position: 'absolute',
                                    top: '1rem',
                                    right: '1rem',
                                    background: 'none',
                                    color: 'var(--text-muted)',
                                    fontSize: '0.8rem'
                                }}
                            >
                                Delete
                            </button>

                            <div style={{ marginBottom: '1rem' }}>
                                <span style={{
                                    fontSize: '0.75rem',
                                    color: 'var(--accent-primary)',
                                    fontWeight: '700',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>
                                    {run.searchDate}
                                </span>
                                <h3 style={{ marginTop: '0.25rem' }}>{run.runId}</h3>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>Routes:</span>
                                    <span>{run.criteria.origins.join('/')} → {run.criteria.destinations.join('/')}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>Type:</span>
                                    <span>{run.type === 'round-trip' ? 'Round-Trip' : 'One-Way'}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>Date Range:</span>
                                    <span>{run.type === 'round-trip' ? `${run.criteria.outboundDate} / ${run.criteria.returnDate}` : `${run.criteria.startDate} - ${run.criteria.endDate}`}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>Best Price:</span>
                                    <span style={{ color: 'var(--accent-success)', fontWeight: 'bold' }}>{getBestPrice(run)}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>Found:</span>
                                    <span>{run.type === 'round-trip' ? run.roundTrips?.length || 0 : run.flights?.length || 0} options</span>
                                </div>
                            </div>

                            <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)' }}>
                                <button
                                    className="btn-secondary"
                                    style={{ width: '100%', fontSize: '0.85rem', padding: '0.5rem' }}
                                    onClick={() => onViewDetails(run)}
                                >
                                    View Full Result
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
