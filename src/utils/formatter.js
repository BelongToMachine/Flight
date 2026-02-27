import { FLIGHT_DATA_TEMPLATE } from './schema';

/**
 * Utility for formatting and handling flight data
 */

const COUNTRIES = [
    'Thailand', 'Japan', 'Malaysia', 'Vietnam', 'Singapore', 'South Korea', 'China',
    'France', 'Italy', 'Spain', 'Germany', 'United Kingdom', 'USA', 'United States',
    'Australia', 'Canada', 'Indonesia', 'Philippines', 'Switzerland', 'Turkey'
];

export const generateAiPrompt = (criteria) => {
    const countriesInDest = criteria.destinations.filter(d =>
        COUNTRIES.some(country => d.toLowerCase().includes(country.toLowerCase()))
    );

    let expansionInstruction = "";
    if (countriesInDest.length > 0) {
        expansionInstruction = `\nNote: For destinations detected as countries (${countriesInDest.join(', ')}), please find and include results for the 3 most popular tourist cities instead of just searching for the country name itself.`;
    }

    const nonStopInstruction = criteria.nonStopOnly ? "\n- Preference: ONLY search for non-stop flights." : "";

    let dateCriteria = "";
    if (criteria.type === 'round-trip') {
        dateCriteria = `
- Outbound Date (Leave origin to destination): ${criteria.outboundDate}
- Return Date (Leave destination back to origin): ${criteria.returnDate}
- Required Date Combinations (You MUST search for exactly these 3 combinations):
  1. Outbound Date: ${new Date(new Date(criteria.outboundDate).getTime() - 86400000).toISOString().split('T')[0]} (1 day earlier) | Return Date: ${criteria.returnDate} (Original)
  2. Outbound Date: ${criteria.outboundDate} (Original) | Return Date: ${new Date(new Date(criteria.returnDate).getTime() + 86400000).toISOString().split('T')[0]} (1 day later)
  3. Outbound Date: ${criteria.outboundDate} (Original) | Return Date: ${criteria.returnDate} (Original)`;
    } else {
        dateCriteria = `- Dates: ${criteria.startDate} to ${criteria.endDate} (Flexibility: +/- ${criteria.flexibility} days)`;
    }

    const typeInstruction = criteria.type === 'round-trip' ?
        "\nIMPORTANT: Search for ROUND-TRIP tickets (go-and-back) and provide the combined total price." : "";

    return `
Please research flight prices for the following criteria and return them ONLY in the JSON format specified below.

Criteria:
- Type: ${criteria.type === 'round-trip' ? 'Round-Trip' : 'One-Way'}
- Origins: ${criteria.origins.join(', ')}
- Destinations: ${criteria.destinations.join(', ')}${typeInstruction}
${dateCriteria}${nonStopInstruction}
${expansionInstruction}

Required JSON Format (Use 'flights' array for one-way, 'roundTrips' array for round-trip):
${FLIGHT_DATA_TEMPLATE}

Please ensure all prices are in the local currency (specify in notes if needed) and dates follow YYYY-MM-DD.
`;
};

export const formatPrice = (price) => {
    return new Intl.NumberFormat('zh-CN', {
        style: 'currency',
        currency: 'CNY',
    }).format(price);
};
