import React, { useState } from 'react';
import { validateFlightData } from '../utils/schema';

const RecordForm = ({ onAddRun }) => {
    const [jsonInput, setJsonInput] = useState('');
    const [error, setError] = useState('');

    const handleImport = () => {
        try {
            const data = JSON.parse(jsonInput);
            if (validateFlightData(data)) {
                onAddRun(data);
                setJsonInput('');
                setError('');
            } else {
                setError('Invalid flight data format. Please check the schema.');
            }
        } catch (e) {
            setError('Invalid JSON format. Please ensure the input is valid JSON.');
        }
    };

    const handleManualEntry = () => {
        // For now, we'll focus on JSON import as requested for AI-generated data
        const template = {
            runId: `run-${new Date().toISOString().replace(/[:.]/g, '-')}`,
            searchDate: new Date().toISOString().split('T')[0],
            type: "round-trip",
            criteria: {
                origins: ["Hangzhou", "Shanghai"],
                destinations: ["Thailand"],
                outboundDate: "2026-04-03",
                returnDate: "2026-04-06",
                flexibility: 1,
                nonStopOnly: false
            },
            roundTrips: [
                {
                    id: "rt1",
                    origin: "Shanghai",
                    destination: "Bangkok",
                    outboundDate: "2026-04-03",
                    returnDate: "2026-04-06",
                    price: 2500,
                    outboundAirline: "China Eastern",
                    outboundFlightNumber: "MU541",
                    returnAirline: "Thai Airways",
                    returnFlightNumber: "TG662",
                    note: "Direct round trip"
                }
            ]
        };
        setJsonInput(JSON.stringify(template, null, 2));
        setError('Template loaded. Please fill in the details and click Import.');
    };

    return (
        <div className="card animate-fade-in">
            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>✈️</span> Record New Search
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    Paste the JSON results from your AI search here.
                    Use the template generator in the sidebar if you need a specific prompt for the AI.
                </p>

                <textarea
                    style={{
                        width: '100%',
                        height: '200px',
                        background: 'var(--bg-surface-lighter)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: 'var(--radius-md)',
                        color: 'var(--text-primary)',
                        padding: '1rem',
                        fontFamily: 'monospace',
                        fontSize: '0.85rem',
                        resize: 'vertical'
                    }}
                    placeholder="Paste JSON here..."
                    value={jsonInput}
                    onChange={(e) => setJsonInput(e.target.value)}
                />

                {error && (
                    <p style={{
                        color: error.includes('Template') ? 'var(--accent-primary)' : 'var(--accent-danger)',
                        fontSize: '0.85rem'
                    }}>
                        {error}
                    </p>
                )}

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn-primary" onClick={handleImport} style={{ flex: 1 }}>
                        Import Run
                    </button>
                    <button className="btn-secondary" onClick={handleManualEntry}>
                        Load Template
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RecordForm;
