/**
 * Standardized Schema for Flight Search Runs
 */

export const FLIGHT_DATA_TEMPLATE = `
{
  "runId": "string (unique identifier, e.g., 'run-2024-03-24-1530')",
  "searchDate": "string (YYYY-MM-DD)",
  "type": "string ('one-way' or 'round-trip')",
  "criteria": {
    "origins": ["string"],
    "destinations": ["string"],
    "startDate": "string (YYYY-MM-DD, for one-way only)",
    "endDate": "string (YYYY-MM-DD, for one-way only)",
    "outboundDate": "string (YYYY-MM-DD, for round-trip only)",
    "returnDate": "string (YYYY-MM-DD, for round-trip only)",
    "flexibility": "number (days)",
    "nonStopOnly": "boolean"
  },
  "flights": [
    {
      "id": "string",
      "origin": "string",
      "destination": "string",
      "date": "string (YYYY-MM-DD)",
      "price": "number",
      "airline": "string",
      "flightNumber": "string",
      "isNonStop": "boolean",
      "note": "string (optional)"
    }
  ],
  "roundTrips": [
    {
      "id": "string",
      "origin": "string",
      "destination": "string",
      "outboundDate": "string (YYYY-MM-DD)",
      "returnDate": "string (YYYY-MM-DD)",
      "price": "number (total price for go and back)",
      "outboundAirline": "string",
      "outboundFlightNumber": "string",
      "returnAirline": "string",
      "returnFlightNumber": "string",
      "note": "string (optional)"
    }
  ]
}
`;

export const validateFlightData = (data) => {
  if (!data.runId || !data.searchDate) return false;
  if (!data.type) data.type = 'one-way'; // default for backwards compatibility

  if (data.type === 'round-trip') {
    if (!data.roundTrips || !Array.isArray(data.roundTrips)) return false;
  } else {
    if (!data.flights || !Array.isArray(data.flights)) return false;
  }
  return true;
};
