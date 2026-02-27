import React from 'react';
import { formatPrice } from '../utils/formatter';

const ComparisonGrid = ({ runs }) => {
    if (runs.length === 0) {
        return (
            <div className="card glass" style={{ textAlign: 'center', padding: '4rem' }}>
                <p>No runs to compare. Start by recording some search results.</p>
            </div>
        );
    }

    // Separate runs by type for comparison since their data structures and meanings differ
    const oneWayRuns = runs.filter(r => r.type !== 'round-trip');
    const roundTripRuns = runs.filter(r => r.type === 'round-trip');

    // --- ONE-WAY COMPARISON DATA ---
    const owRoutes = [];
    oneWayRuns.forEach(run => {
        run.flights.forEach(f => {
            const key = `${f.origin} → ${f.destination}`;
            if (!routes.includes(key)) routes.push(key);
        });
    });

    const owDates = [];
    oneWayRuns.forEach(run => {
        (run.flights || []).forEach(f => {
            if (!owDates.includes(f.date)) owDates.push(f.date);
        });
    });
    owDates.sort();

    // --- ROUND-TRIP COMPARISON DATA ---
    const rtRoutes = [];
    roundTripRuns.forEach(run => {
        (run.roundTrips || []).forEach(rt => {
            const key = `${rt.origin} ⇄ ${rt.destination}`;
            if (!rtRoutes.includes(key)) rtRoutes.push(key);
        });
    });

    const rtDateCombos = [];
    roundTripRuns.forEach(run => {
        (run.roundTrips || []).forEach(rt => {
            const key = `${rt.outboundDate} / ${rt.returnDate}`;
            if (!rtDateCombos.includes(key)) rtDateCombos.push(key);
        });
    });
    rtDateCombos.sort();

    return (
        <div className="animate-fade-in">
            <h1 style={{ marginBottom: '2rem' }}>Price Analysis</h1>

            {owRoutes.length > 0 && <h2 style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>One-Way Flights</h2>}
            {owRoutes.map(route => (
                <div key={route} className="card" style={{ marginBottom: '2rem', overflowX: 'auto' }}>
                    <h3 style={{ marginBottom: '1.5rem', color: 'var(--accent-primary)' }}>{route}</h3>

                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Date</th>
                                {oneWayRuns.slice().reverse().map(run => (
                                    <th key={run.runId} style={{ padding: '1rem', fontSize: '0.8rem', minWidth: '120px' }}>
                                        Run: {run.searchDate}
                                        <div style={{ fontWeight: '400', opacity: 0.6 }}>{run.runId.slice(-5)}</div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {owDates.map(date => {
                                const rowFlights = oneWayRuns.slice().reverse().map(run =>
                                    (run.flights || []).find(f => `${f.origin} → ${f.destination}` === route && f.date === date)
                                );

                                // If no flight for this date in any run, skip row
                                if (rowFlights.every(f => !f)) return null;

                                const minPrice = Math.min(...rowFlights.filter(f => f).map(f => f.price));

                                return (
                                    <tr key={date} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                                        <td style={{ padding: '1rem', fontWeight: '600' }}>{date}</td>
                                        {rowFlights.map((f, idx) => (
                                            <td key={idx} style={{ padding: '1rem' }}>
                                                {f ? (
                                                    <div style={{
                                                        color: f.price === minPrice ? 'var(--accent-success)' : 'inherit',
                                                        fontWeight: f.price === minPrice ? 'bold' : 'normal'
                                                    }}>
                                                        {formatPrice(f.price)}
                                                        <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>
                                                            {f.flightNumber || f.airline}
                                                            {f.isNonStop && <span style={{ color: 'var(--accent-primary)', marginLeft: '0.4rem' }}>• Non-stop</span>}
                                                        </div>
                                                        {f.price === minPrice && <span style={{ marginLeft: '0.5rem', fontSize: '0.7rem' }}>⭐</span>}
                                                    </div>
                                                ) : (
                                                    <span style={{ color: 'var(--text-muted)' }}>-</span>
                                                )}
                                            </td>
                                        ))}
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            ))}

            {rtRoutes.length > 0 && <h2 style={{ marginBottom: '1.5rem', marginTop: '3rem', color: 'var(--text-secondary)' }}>Round-Trip Combinations</h2>}
            {rtRoutes.map(route => (
                <div key={route} className="card" style={{ marginBottom: '2rem', overflowX: 'auto' }}>
                    <h3 style={{ marginBottom: '1.5rem', color: 'var(--accent-primary)' }}>{route}</h3>

                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Outbound / Return</th>
                                {roundTripRuns.slice().reverse().map(run => (
                                    <th key={run.runId} style={{ padding: '1rem', fontSize: '0.8rem', minWidth: '160px' }}>
                                        Run: {run.searchDate}
                                        <div style={{ fontWeight: '400', opacity: 0.6 }}>{run.runId.slice(-5)}</div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {rtDateCombos.map(combo => {
                                const [outbound, returnDate] = combo.split(' / ');
                                const rowTrips = roundTripRuns.slice().reverse().map(run =>
                                    (run.roundTrips || []).find(rt => `${rt.origin} ⇄ ${rt.destination}` === route && rt.outboundDate === outbound && rt.returnDate === returnDate)
                                );

                                // If no trip for this combo in any run, skip row
                                if (rowTrips.every(rt => !rt)) return null;

                                const minPrice = Math.min(...rowTrips.filter(rt => rt).map(rt => rt.price));

                                return (
                                    <tr key={combo} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                                        <td style={{ padding: '1rem', fontWeight: '600' }}>
                                            <div style={{ color: 'var(--text-primary)' }}>Out: {outbound}</div>
                                            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Ret: {returnDate}</div>
                                        </td>
                                        {rowTrips.map((rt, idx) => (
                                            <td key={idx} style={{ padding: '1rem' }}>
                                                {rt ? (
                                                    <div style={{
                                                        color: rt.price === minPrice ? 'var(--accent-success)' : 'inherit',
                                                        fontWeight: rt.price === minPrice ? 'bold' : 'normal'
                                                    }}>
                                                        <div style={{ fontSize: '1.1rem' }}>{formatPrice(rt.price)}</div>
                                                        <div style={{ fontSize: '0.7rem', opacity: 0.7, marginTop: '0.2rem' }}>
                                                            {rt.outboundAirline.split(' ')[0]} ⇄ {rt.returnAirline.split(' ')[0]}
                                                        </div>
                                                        {rt.price === minPrice && <span style={{ marginLeft: '0.5rem', fontSize: '0.7rem' }}>⭐</span>}
                                                    </div>
                                                ) : (
                                                    <span style={{ color: 'var(--text-muted)' }}>-</span>
                                                )}
                                            </td>
                                        ))}
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            ))}
        </div>
    );
};

export default ComparisonGrid;
