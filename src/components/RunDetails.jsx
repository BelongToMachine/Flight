import React from 'react';
import { formatPrice } from '../utils/formatter';

const RunDetails = ({ run, onBack }) => {
    if (!run) return null;

    return (
        <div className="animate-fade-in">
            <header style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <button className="btn-secondary" onClick={onBack} style={{ padding: '0.5rem 1rem' }}>
                    ← Back to Dashboard
                </button>
                <h1 style={{ margin: 0 }}>Run: {run.runId}</h1>
            </header>

            <div className="card" style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>Search Criteria</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                    <div>
                        <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.8rem' }}>Origins</span>
                        <span>{run.criteria.origins.join(', ')}</span>
                    </div>
                    <div>
                        <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.8rem' }}>Destinations</span>
                        <span>{run.criteria.destinations.join(', ')}</span>
                    </div>
                    {run.type === 'round-trip' ? (
                        <>
                            <div>
                                <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.8rem' }}>Outbound Date</span>
                                <span>{run.criteria.outboundDate}</span>
                            </div>
                            <div>
                                <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.8rem' }}>Return Date</span>
                                <span>{run.criteria.returnDate}</span>
                            </div>
                        </>
                    ) : (
                        <>
                            <div>
                                <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.8rem' }}>Date Range</span>
                                <span>{run.criteria.startDate} to {run.criteria.endDate}</span>
                            </div>
                            <div>
                                <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.8rem' }}>Flexibility</span>
                                <span>+/- {run.criteria.flexibility} Days</span>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {run.type === 'round-trip' ? (
                <div className="card">
                    <h3 style={{ marginBottom: '1.5rem' }}>Round-Trip Combinations ({(run.roundTrips || []).length})</h3>
                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                        {(run.roundTrips || []).map((rt, idx) => (
                            <div key={idx} style={{
                                padding: '1.5rem',
                                border: '1px solid var(--glass-border)',
                                borderRadius: 'var(--radius-md)',
                                background: 'rgba(255,255,255,0.02)'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                                    <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{rt.origin} ⇄ {rt.destination}</h4>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ color: 'var(--accent-success)', fontWeight: 'bold', fontSize: '1.25rem' }}>
                                            {formatPrice(rt.price)}
                                        </div>
                                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Total Price</span>
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                                    <div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', fontWeight: 'bold', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Outbound</div>
                                        <div style={{ fontSize: '0.9rem' }}><strong>Date:</strong> {rt.outboundDate}</div>
                                        <div style={{ fontSize: '0.9rem' }}><strong>Airline:</strong> {rt.outboundAirline || 'N/A'}</div>
                                        <div style={{ fontSize: '0.9rem' }}><strong>Flight:</strong> {rt.outboundFlightNumber || 'N/A'}</div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', fontWeight: 'bold', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Return</div>
                                        <div style={{ fontSize: '0.9rem' }}><strong>Date:</strong> {rt.returnDate}</div>
                                        <div style={{ fontSize: '0.9rem' }}><strong>Airline:</strong> {rt.returnAirline || 'N/A'}</div>
                                        <div style={{ fontSize: '0.9rem' }}><strong>Flight:</strong> {rt.returnFlightNumber || 'N/A'}</div>
                                    </div>
                                </div>
                                {rt.note && (
                                    <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                                        Note: {rt.note}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="card">
                    <h3 style={{ marginBottom: '1.5rem' }}>Flight Results ({(run.flights || []).length})</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Route</th>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Date</th>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Airline</th>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Flight #</th>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Stop</th>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Price</th>
                            </tr>
                        </thead>
                        <tbody>
                            {(run.flights || []).map((flight, idx) => (
                                <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                                    <td style={{ padding: '1rem' }}>{flight.origin} → {flight.destination}</td>
                                    <td style={{ padding: '1rem' }}>{flight.date}</td>
                                    <td style={{ padding: '1rem' }}>{flight.airline || 'N/A'}</td>
                                    <td style={{ padding: '1rem' }}>{flight.flightNumber || 'N/A'}</td>
                                    <td style={{ padding: '1rem' }}>
                                        {flight.isNonStop ?
                                            <span style={{ color: 'var(--accent-primary)', background: 'rgba(0,123,255,0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem' }}>Non-stop</span> :
                                            <span style={{ opacity: 0.5 }}>Stopover</span>
                                        }
                                    </td>
                                    <td style={{ padding: '1rem', color: 'var(--accent-success)', fontWeight: 'bold' }}>
                                        {formatPrice(flight.price)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default RunDetails;
