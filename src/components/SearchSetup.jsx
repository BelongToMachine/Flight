import React, { useState, useEffect } from 'react';
import { generateAiPrompt } from '../utils/formatter';

const SearchSetup = ({ onUpdatePrompt }) => {
    const [criteria, setCriteria] = useState({
        type: 'one-way',
        origins: ['Hangzhou', 'Shanghai'],
        destinations: ['Thailand'],
        startDate: '2026-04-03',
        endDate: '2026-04-04',
        outboundDate: '2026-04-03',
        returnDate: '2026-04-06',
        flexibility: 1,
        nonStopOnly: false
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'origins' || name === 'destinations') {
            setCriteria(prev => ({ ...prev, [name]: value.split(',').map(s => s.trim()) }));
        } else if (name === 'flexibility') {
            setCriteria(prev => ({ ...prev, [name]: parseInt(value) || 0 }));
        } else if (name === 'nonStopOnly') {
            setCriteria(prev => ({ ...prev, [name]: e.target.checked }));
        } else {
            setCriteria(prev => ({ ...prev, [name]: value }));
        }
    };

    useEffect(() => {
        onUpdatePrompt(generateAiPrompt(criteria));
    }, [criteria]);

    return (
        <div className="card glass animate-fade-in" style={{ height: 'fit-content' }}>
            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>🔍</span> 1. Set Your Criteria
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.5rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                        <input
                            type="radio"
                            name="type"
                            value="one-way"
                            checked={criteria.type === 'one-way'}
                            onChange={handleChange}
                            style={{ margin: 0 }}
                        />
                        <span style={{ fontSize: '0.9rem', color: criteria.type === 'one-way' ? 'var(--text-primary)' : 'var(--text-secondary)' }}>One-Way</span>
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                        <input
                            type="radio"
                            name="type"
                            value="round-trip"
                            checked={criteria.type === 'round-trip'}
                            onChange={handleChange}
                            style={{ margin: 0 }}
                        />
                        <span style={{ fontSize: '0.9rem', color: criteria.type === 'round-trip' ? 'var(--text-primary)' : 'var(--text-secondary)' }}>Round-Trip</span>
                    </label>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Origins (comma separated)</label>
                    <input
                        name="origins"
                        value={criteria.origins.join(', ')}
                        onChange={handleChange}
                        placeholder="e.g. Hangzhou, Shanghai"
                    />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Destinations (comma separated)</label>
                    <input
                        name="destinations"
                        value={criteria.destinations.join(', ')}
                        onChange={handleChange}
                        placeholder="e.g. Thailand, Malaysia"
                    />
                </div>

                {criteria.type === 'one-way' ? (
                    <>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Start Date</label>
                                <input type="date" name="startDate" value={criteria.startDate} onChange={handleChange} />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>End Date</label>
                                <input type="date" name="endDate" value={criteria.endDate} onChange={handleChange} />
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Flexibility (+/- days)</label>
                            <select name="flexibility" value={criteria.flexibility} onChange={handleChange}>
                                <option value="0">Fixed Dates</option>
                                <option value="1">+/- 1 Day</option>
                                <option value="2">+/- 2 Days</option>
                                <option value="3">+/- 3 Days</option>
                            </select>
                        </div>
                    </>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Outbound Date</label>
                            <input type="date" name="outboundDate" value={criteria.outboundDate} onChange={handleChange} />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Return Date</label>
                            <input type="date" name="returnDate" value={criteria.returnDate} onChange={handleChange} />
                        </div>
                    </div>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
                    <input
                        type="checkbox"
                        id="nonStopOnly"
                        name="nonStopOnly"
                        checked={criteria.nonStopOnly}
                        onChange={handleChange}
                        style={{ width: 'auto', margin: 0 }}
                    />
                    <label htmlFor="nonStopOnly" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                        Non-stop flights only
                    </label>
                </div>
            </div>
        </div>
    );
};

export default SearchSetup;
