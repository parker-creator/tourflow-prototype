#!/usr/bin/env node
/**
 * TourFlow Airtable Integration
 * BACKEND FOR TOURFLOW APP ONLY - Not for OpCen operational tasks
 * Base: appQf2ZXi718WJdLi (TourFlow)
 * 
 * This module handles:
 * - Tour shows and dates
 * - Personnel management
 * - Travel bookings (flights, hotels, transport)
 * - Venue information
 * - Tour-related expenses
 * 
 * Do NOT use for OpCen task management - use local JSON instead.
 */

const Airtable = require('airtable');

const BASE_ID = 'appQf2ZXi718WJdLi';

// Table IDs - Created 2026-02-18
const TABLES = {
  SHOWS: 'tblQRapVFOsSygFmW',
  PERSONNEL: 'tblTm6N5oYLYkKIUc',
  FLIGHTS: 'tbljisvUSosYLZzRh',
  HOTELS: 'tblgv3d9kSJH5O6gF',
  TRANSPORT: 'tblKJbsHBclxdyYRO',
  EXPENSES: 'tbl305lOa4quIFIya',
  DAYSHEETS: 'tbltPG5SIvFNWMEVA'
};

class TourFlowDB {
  constructor(apiKey) {
    this.base = new Airtable({ apiKey }).base(BASE_ID);
  }

  // Health check
  async healthCheck() {
    try {
      const records = await this.base(TABLES.TASKS).select({ maxRecords: 1 }).firstPage();
      return { 
        ok: true, 
        base: 'TourFlow',
        baseId: BASE_ID,
        message: 'Connected to TourFlow base (tour data only)',
        tables: Object.keys(TABLES).filter(k => TABLES[k])
      };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  }

  // Get base info
  async getBaseInfo() {
    return {
      id: BASE_ID,
      name: 'TourFlow',
      purpose: 'Tour management backend',
      tables: ['SHOWS', 'PERSONNEL', 'VENUES', 'TRANSPORT', 'HOTELS', 'EXPENSES'],
      note: 'For tour data only - NOT for OpCen operational tasks'
    };
  }

  // TODO: Add tour-specific methods
  // - createShow()
  // - getShows()
  // - updateShow()
  // - createPersonnel()
  // - getPersonnel()
  // - createFlight()
  // - getFlights()
  // - etc.
}

// CLI usage
if (require.main === module) {
  const apiKey = process.env.AIRTABLE_API_KEY;
  if (!apiKey) {
    console.error('Error: AIRTABLE_API_KEY environment variable required');
    process.exit(1);
  }

  const tourflow = new TourFlowDB(apiKey);
  const command = process.argv[2];

  (async () => {
    switch (command) {
      case 'health':
        const health = await tourflow.healthCheck();
        console.log(JSON.stringify(health, null, 2));
        break;
      
      case 'info':
        const info = await tourflow.getBaseInfo();
        console.log(JSON.stringify(info, null, 2));
        break;
      
      default:
        console.log(`
TourFlow Airtable Integration
Base: ${BASE_ID}
Purpose: TourFlow app backend (NOT OpCen tasks)

Usage: node tourflow-db.js <command>

Commands:
  health    - Check connection to TourFlow base
  info      - Get base information

NOTE: This base is for tour data only (shows, personnel, travel).
OpCen tasks are stored separately in local JSON.
        `);
    }
  })();
}

module.exports = TourFlowDB;