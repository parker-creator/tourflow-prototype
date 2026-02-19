#!/usr/bin/env node
/**
 * Airtable TourFlow Integration
 * Handles syncing tour data between TourFlow and Airtable TLC Budget
 */

const Airtable = require('airtable');

// Configuration
const BASE_ID = 'app09RLjzWfs9b7jF';
const TABLES = {
  SHOWS: 'tblzwobWu0y9oVfzb',
  PERSONNEL: 'tblWY4dLQYkQYWke9',
  VENDORS: 'tbls8HhKTNDmJVXmt',
  FLIGHTS: 'tblK1ZLtmyve4YfOQ',
  HOTELS: 'tbl6ULvGQzqarFMxs',
  PRODUCTION_EXPENSES: 'tblvHgdTmjfhYp1Al',
  GENERAL_EXPENSES: 'tbljEiILragEtbG1C',
  GROUND_TRANSPORT: 'tbl2oetGjVL3z1tFa'
};

class TourFlowAirtable {
  constructor(apiKey) {
    this.base = new Airtable({ apiKey }).base(BASE_ID);
  }

  // Health check - verify connection
  async healthCheck() {
    try {
      const records = await this.base(TABLES.SHOWS).select({ maxRecords: 1 }).firstPage();
      return { ok: true, message: 'Connected to Airtable', records: records.length };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  }

  // Get all shows
  async getShows() {
    const records = await this.base(TABLES.SHOWS).select().all();
    return records.map(r => ({ id: r.id, ...r.fields }));
  }

  // Get personnel
  async getPersonnel() {
    const records = await this.base(TABLES.PERSONNEL).select().all();
    return records.map(r => ({ id: r.id, ...r.fields }));
  }

  // Add flight from email data
  async addFlight(flightData) {
    const {
      flightId,
      showId,
      personId,
      flightType,
      departureAirport,
      arrivalAirport,
      departureDate,
      departureTime,
      carrier,
      flightNumber,
      fareClass,
      actualCost,
      confirmationNumber,
      travelAgencyRef,
      bookedBy = 'TAG',
      status = 'Confirmed'
    } = flightData;

    const fields = {
      'Flight ID': flightId,
      'Flight Type': flightType,
      'Departure Airport': departureAirport,
      'Arrival Airport': arrivalAirport,
      'Departure Date': departureDate,
      'Departure Time': departureTime,
      'Carrier': carrier,
      'Flight Number': flightNumber,
      'Fare Class': fareClass,
      'Actual Cost': actualCost,
      'Confirmation Number': confirmationNumber,
      'Travel Agency Ref': travelAgencyRef,
      'Booked By': bookedBy,
      'Status': status
    };

    // Add links if provided
    if (showId) fields['Show'] = [showId];
    if (personId) fields['Person'] = [personId];

    const record = await this.base(TABLES.FLIGHTS).create(fields);
    return { id: record.id, ...record.fields };
  }

  // Add hotel from email data
  async addHotel(hotelData) {
    const {
      bookingId,
      showId,
      personId,
      hotelName,
      address,
      checkInDate,
      checkOutDate,
      roomType,
      roomRate,
      taxesFees,
      totalCost,
      confirmationNumber,
      bookedBy = 'TAG',
      status = 'Confirmed'
    } = hotelData;

    const fields = {
      'Booking ID': bookingId,
      'Hotel Name': hotelName,
      'Address': address,
      'Check-in Date': checkInDate,
      'Check-out Date': checkOutDate,
      'Room Type': roomType,
      'Room Rate': roomRate,
      'Taxes & Fees': taxesFees,
      'Total Cost': totalCost,
      'Confirmation Number': confirmationNumber,
      'Booked By': bookedBy,
      'Status': status
    };

    if (showId) fields['Show'] = [showId];
    if (personId) fields['Person'] = [personId];

    const record = await this.base(TABLES.HOTELS).create(fields);
    return { id: record.id, ...record.fields };
  }

  // Get next flight ID
  async getNextFlightId() {
    const records = await this.base(TABLES.FLIGHTS).select({
      sort: [{ field: 'Flight ID', direction: 'desc' }],
      maxRecords: 1
    }).firstPage();
    
    if (records.length === 0) return 'F-001';
    
    const lastId = records[0].fields['Flight ID'];
    const num = parseInt(lastId.split('-')[1]) + 1;
    return `F-${String(num).padStart(3, '0')}`;
  }

  // Find person by name
  async findPersonByName(name) {
    const records = await this.base(TABLES.PERSONNEL).select({
      filterByFormula: `{Name} = '${name}'`
    }).firstPage();
    return records.length > 0 ? records[0].id : null;
  }

  // Find show by date and city
  async findShowByDateCity(date, city) {
    const records = await this.base(TABLES.SHOWS).select({
      filterByFormula: `AND({Show Date} = '${date}', {City} = '${city}')`
    }).firstPage();
    return records.length > 0 ? records[0].id : null;
  }

  // Batch create flights (for email processing)
  async batchCreateFlights(flights) {
    const results = [];
    const errors = [];

    for (const flight of flights) {
      try {
        // Auto-assign flight ID if not provided
        if (!flight.flightId) {
          flight.flightId = await this.getNextFlightId();
        }

        // Try to find linked records
        if (flight.personName && !flight.personId) {
          flight.personId = await this.findPersonByName(flight.personName);
        }
        if (flight.showDate && flight.city && !flight.showId) {
          flight.showId = await this.findShowByDateCity(flight.showDate, flight.city);
        }

        const result = await this.addFlight(flight);
        results.push(result);
      } catch (err) {
        errors.push({ flight, error: err.message });
      }
    }

    return { created: results.length, errors, results };
  }
}

// CLI usage
if (require.main === module) {
  const apiKey = process.env.AIRTABLE_API_KEY;
  if (!apiKey) {
    console.error('Error: AIRTABLE_API_KEY environment variable required');
    process.exit(1);
  }

  const tourflow = new TourFlowAirtable(apiKey);

  // Command handling
  const command = process.argv[2];

  (async () => {
    switch (command) {
      case 'health':
        const health = await tourflow.healthCheck();
        console.log(JSON.stringify(health, null, 2));
        break;
      
      case 'shows':
        const shows = await tourflow.getShows();
        console.log(JSON.stringify(shows, null, 2));
        break;
      
      case 'personnel':
        const personnel = await tourflow.getPersonnel();
        console.log(JSON.stringify(personnel, null, 2));
        break;
      
      case 'next-flight-id':
        const nextId = await tourflow.getNextFlightId();
        console.log(nextId);
        break;
      
      default:
        console.log(`
TourFlow Airtable Integration

Usage: node airtable-tourflow.js <command>

Commands:
  health          - Check Airtable connection
  shows           - List all shows
  personnel       - List all personnel
  next-flight-id  - Get next available flight ID
        `);
    }
  })();
}

module.exports = TourFlowAirtable;