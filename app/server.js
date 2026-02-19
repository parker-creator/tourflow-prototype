#!/usr/bin/env node
/**
 * TourFlow Server
 * Express API + Static file serving for the TourFlow app
 * Connects to Airtable base: appQf2ZXi718WJdLi
 */

const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Airtable config
const AIRTABLE_PAT = process.env.AIRTABLE_API_KEY;
const BASE_ID = 'appQf2ZXi718WJdLi';

const TABLES = {
  shows: 'tblQRapVFOsSygFmW',
  personnel: 'tblTm6N5oYLYkKIUc',
  flights: 'tbljisvUSosYLZzRh',
  hotels: 'tblgv3d9kSJH5O6gF',
  transport: 'tblKJbsHBclxdyYRO',
  expenses: 'tbl305lOa4quIFIya',
  daysheets: 'tbltPG5SIvFNWMEVA'
};

if (!AIRTABLE_PAT) {
  console.error('ERROR: AIRTABLE_API_KEY env var required');
  process.exit(1);
}

// Airtable API helper
async function airtableFetch(tableKey, options = {}) {
  const tableId = TABLES[tableKey];
  if (!tableId) throw new Error(`Unknown table: ${tableKey}`);

  const { method = 'GET', body, recordId, params } = options;
  let url = `https://api.airtable.com/v0/${BASE_ID}/${tableId}`;
  if (recordId) url += `/${recordId}`;
  if (params) {
    const qs = new URLSearchParams(params).toString();
    url += `?${qs}`;
  }

  const fetchOptions = {
    method,
    headers: {
      'Authorization': `Bearer ${AIRTABLE_PAT}`,
      'Content-Type': 'application/json'
    }
  };
  if (body) fetchOptions.body = JSON.stringify(body);

  const res = await fetch(url, fetchOptions);
  const data = await res.json();
  if (data.error) throw new Error(data.error.message || JSON.stringify(data.error));
  return data;
}

// GET all records from a table
async function getAllRecords(tableKey, sort) {
  const records = [];
  let offset;
  do {
    const params = {};
    if (offset) params.offset = offset;
    if (sort) params['sort[0][field]'] = sort;
    if (sort) params['sort[0][direction]'] = 'asc';
    const data = await airtableFetch(tableKey, { params });
    records.push(...data.records);
    offset = data.offset;
  } while (offset);
  return records;
}

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// ---- API ROUTES ----

// List tables (for debugging)
app.get('/api/tables', (req, res) => {
  res.json(TABLES);
});

// Generic CRUD for any table
for (const [key] of Object.entries(TABLES)) {
  // GET all
  app.get(`/api/${key}`, async (req, res) => {
    try {
      const sort = req.query.sort || undefined;
      const records = await getAllRecords(key, sort);
      res.json(records.map(r => ({ id: r.id, ...r.fields })));
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // GET one
  app.get(`/api/${key}/:id`, async (req, res) => {
    try {
      const data = await airtableFetch(key, { recordId: req.params.id });
      res.json({ id: data.id, ...data.fields });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // POST create
  app.post(`/api/${key}`, async (req, res) => {
    try {
      const data = await airtableFetch(key, {
        method: 'POST',
        body: { fields: req.body }
      });
      res.json({ id: data.id, ...data.fields });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // PATCH update
  app.patch(`/api/${key}/:id`, async (req, res) => {
    try {
      const data = await airtableFetch(key, {
        method: 'PATCH',
        recordId: req.params.id,
        body: { fields: req.body }
      });
      res.json({ id: data.id, ...data.fields });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // DELETE
  app.delete(`/api/${key}/:id`, async (req, res) => {
    try {
      await airtableFetch(key, { method: 'DELETE', recordId: req.params.id });
      res.json({ deleted: true });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
}

// Dashboard stats
app.get('/api/dashboard', async (req, res) => {
  try {
    const [shows, personnel, flights, hotels, expenses] = await Promise.all([
      getAllRecords('shows', 'Date'),
      getAllRecords('personnel'),
      getAllRecords('flights', 'Date'),
      getAllRecords('hotels', 'Check In'),
      getAllRecords('expenses', 'Date')
    ]);

    const now = new Date().toISOString().split('T')[0];
    const upcomingShows = shows.filter(s => s.fields.Date >= now);
    const totalExpenses = expenses.reduce((sum, e) => sum + (e.fields.Amount || 0), 0);
    const totalGuarantees = shows.reduce((sum, s) => sum + (s.fields.Guarantee || 0), 0);

    res.json({
      totalShows: shows.length,
      upcomingShows: upcomingShows.length,
      totalPersonnel: personnel.length,
      totalFlights: flights.length,
      totalHotels: hotels.length,
      totalExpenses,
      totalGuarantees,
      nextShow: upcomingShows.length > 0 ? { id: upcomingShows[0].id, ...upcomingShows[0].fields } : null
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3456;
app.listen(PORT, () => {
  console.log(`🎸 TourFlow running at http://localhost:${PORT}`);
  console.log(`   Airtable base: ${BASE_ID}`);
  console.log(`   Tables: ${Object.keys(TABLES).join(', ')}`);
});
