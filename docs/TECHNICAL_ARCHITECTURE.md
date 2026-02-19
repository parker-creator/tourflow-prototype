# TourFlow — Technical Architecture

## Overview
Modern, scalable tour management platform. Mobile-first with real-time sync and AI features.

---

## Tech Stack

### Frontend
| Layer | Technology | Purpose |
|-------|------------|---------|
| Mobile App | React Native + Expo | iOS/Android native feel |
| Web App | Next.js 14 | Desktop/admin dashboard |
| UI Components | Tamagui | Cross-platform design system |
| State | Zustand | Lightweight state management |
| Queries | TanStack Query | Server state, caching, sync |

### Backend
| Layer | Technology | Purpose |
|-------|------------|---------|
| API | Node.js + Fastify | High-performance API |
| Database | PostgreSQL | Relational data |
| Cache | Redis | Session, real-time, rate limiting |
| Search | Meilisearch | Fast venue/artist search |
| Files | AWS S3 + CloudFront | Document storage, CDN |
| Real-time | Socket.io | Live chat, updates |

### AI/ML
| Service | Provider | Purpose |
|---------|----------|---------|
| Route Optimization | Custom + Google Maps | Smart routing, HOS compliance |
| Expense OCR | AWS Textract | Receipt parsing |
| Advance Generator | OpenAI GPT-4 | Email generation |
| Smart Suggestions | OpenAI GPT-4 | Next actions, alerts |

### Infrastructure
| Layer | Technology |
|-------|------------|
| Hosting | Vercel (frontend), Railway/Render (backend) |
| Database | Supabase (PostgreSQL) |
| Auth | Clerk.dev (multi-role, SSO) |
| Monitoring | Sentry + LogRocket |
| CI/CD | GitHub Actions |

---

## Database Schema (Core Tables)

```sql
-- Tours
CREATE TABLE tours (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    artist_name VARCHAR(255),
    start_date DATE,
    end_date DATE,
    status VARCHAR(50), -- planning, active, completed
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Shows
CREATE TABLE shows (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tour_id UUID REFERENCES tours(id),
    venue_id UUID REFERENCES venues(id),
    date DATE NOT NULL,
    status VARCHAR(50), -- hold, confirmed, cancelled
    
    -- Times
    load_in TIME,
    sound_check TIME,
    doors TIME,
    show_time TIME,
    curfew TIME,
    
    -- Production
    day_sheet JSONB,
    advance_notes TEXT,
    
    created_at TIMESTAMP DEFAULT NOW()
);

-- Venues
CREATE TABLE venues (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    city VARCHAR(255),
    state VARCHAR(255),
    country VARCHAR(255),
    address TEXT,
    capacity INTEGER,
    
    -- Contacts
    production_contact JSONB,
    hospitality_contact JSONB,
    
    -- Documents (links to S3)
    tech_pack_url VARCHAR(500),
    stage_plot_url VARCHAR(500),
    input_list_url VARCHAR(500),
    
    created_at TIMESTAMP DEFAULT NOW()
);

-- Users (Crew)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255),
    role VARCHAR(50), -- tour_manager, production_manager, artist, crew
    phone VARCHAR(50),
    avatar_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Tour Members (junction)
CREATE TABLE tour_members (
    tour_id UUID REFERENCES tours(id),
    user_id UUID REFERENCES users(id),
    role VARCHAR(50),
    joined_at TIMESTAMP DEFAULT NOW(),
    PRIMARY KEY (tour_id, user_id)
);

-- Guest Lists
CREATE TABLE guest_list_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    show_id UUID REFERENCES shows(id),
    name VARCHAR(255) NOT NULL,
    pass_type VARCHAR(50), -- AAA, AA, Guest, Working
    quantity INTEGER DEFAULT 1,
    requested_by UUID REFERENCES users(id),
    checked_in BOOLEAN DEFAULT FALSE,
    checked_in_at TIMESTAMP,
    notes TEXT
);

-- Expenses
CREATE TABLE expenses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tour_id UUID REFERENCES tours(id),
    show_id UUID REFERENCES shows(id),
    user_id UUID REFERENCES users(id),
    
    category VARCHAR(50), -- food, transport, hotel, misc
    amount DECIMAL(10,2),
    currency VARCHAR(3) DEFAULT 'USD',
    
    -- Receipt
    receipt_url VARCHAR(500),
    receipt_data JSONB, -- parsed OCR data
    
    description TEXT,
    date DATE,
    
    created_at TIMESTAMP DEFAULT NOW()
);

-- Messages (Chat)
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tour_id UUID REFERENCES tours(id),
    sender_id UUID REFERENCES users(id),
    content TEXT,
    attachments JSONB,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Advances
CREATE TABLE advances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    show_id UUID REFERENCES shows(id),
    sent_to VARCHAR(255),
    subject VARCHAR(255),
    content TEXT, -- AI generated
    sent_at TIMESTAMP,
    opened_at TIMESTAMP,
    replied_at TIMESTAMP,
    status VARCHAR(50) -- draft, sent, opened, replied
);
```

---

## API Structure

### REST Endpoints

```
/api/v1/tours
  GET    /              → List tours
  POST   /              → Create tour
  GET    /:id           → Get tour details
  PATCH  /:id           → Update tour
  DELETE /:id           → Delete tour

/api/v1/tours/:tourId/shows
  GET    /              → List shows
  POST   /              → Create show
  GET    /:id           → Get show details
  PATCH  /:id           → Update show
  DELETE /:id           → Delete show

/api/v1/tours/:tourId/guest-list
  GET    /              → Get guest list
  POST   /              → Add guest
  PATCH  /:id           → Update guest
  DELETE /:id           → Remove guest
  POST   /:id/checkin   → Check in guest

/api/v1/tours/:tourId/expenses
  GET    /              → List expenses
  POST   /              → Add expense
  POST   /scan          → OCR scan receipt
  GET    /summary       → Budget summary

/api/v1/venues
  GET    /              → Search venues
  GET    /:id           → Get venue details
  POST   /              → Add venue

/api/v1/ai
  POST   /route         → Optimize route
  POST   /advance       → Generate advance email
  POST   /expense-parse → Parse receipt
```

### WebSocket Events

```javascript
// Client → Server
joinTour(tourId)
leaveTour(tourId)
sendMessage(tourId, content)
updateLocation(lat, lng)

// Server → Client
messageReceived(message)
showUpdated(show)
guestCheckedIn(entry)
expenseAdded(expense)
memberLocationUpdate(userId, location)
```

---

## AI Features Implementation

### 1. Route Optimizer
```python
# Input: List of cities with dates
# Output: Optimized route with HOS compliance

def optimize_route(cities_dates, constraints):
    """
    cities_dates: [{city, date, coords}, ...]
    constraints: {max_drive_hours, bus_count, budget}
    """
    
    # Get all pairwise distances
    distances = google_maps.distance_matrix(cities)
    
    # Try different route permutations
    routes = generate_permutations(cities_dates)
    
    # Score each route
    for route in routes:
        score = 0
        score += check_hos_compliance(route)
        score += calculate_cost(route, bus_count)
        score += minimize_travel_days(route)
    
    # Return top 3 options with trade-offs
    return sorted(routes, key=lambda x: x.score)[:3]
```

### 2. Advance Email Generator
```javascript
// Input: Show ID
// Output: Generated email with context

async function generateAdvance(showId) {
    const show = await getShow(showId);
    const venue = await getVenue(show.venue_id);
    const previousAdvances = await getPreviousAdvances(venue.id);
    
    const prompt = `
        Generate a professional advance email for:
        - Artist: ${show.tour.artist_name}
        - Venue: ${venue.name}
        - Date: ${show.date}
        - Times: Load in ${show.load_in}, Sound check ${show.sound_check}, etc.
        
        Previous context: ${previousAdvances[0]?.content || 'None'}
        
        Include standard advance questions about parking, load-in door, catering, etc.
    `;
    
    const email = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [{role: 'user', content: prompt}]
    });
    
    return email.choices[0].message.content;
}
```

### 3. Expense OCR
```javascript
// Input: Image file
// Output: Parsed expense data

async function parseReceipt(imageFile) {
    // Use AWS Textract
    const result = await textract.analyzeExpense({
        Document: { Bytes: imageFile }
    });
    
    return {
        amount: result.ExpenseDocuments[0].SummaryFields.Total,
        vendor: result.ExpenseDocuments[0].SummaryFields.Vendor,
        date: result.ExpenseDocuments[0].SummaryFields.Date,
        category: categorizeExpense(result)
    };
}
```

---

## Phase 1 MVP (Weeks 1-4)

### Week 1: Foundation
- [ ] Set up React Native project with Expo
- [ ] Configure navigation, theming
- [ ] Build design system components
- [ ] Set up Supabase database

### Week 2: Core Day Sheet
- [ ] Day sheet UI (swipeable dates)
- [ ] Show card component
- [ ] Basic CRUD for shows
- [ ] Offline sync with Supabase

### Week 3: Guest List & Expenses
- [ ] Guest list management
- [ ] QR code generation
- [ ] Expense capture with camera
- [ ] Basic receipt upload

### Week 4: Polish & Onboarding
- [ ] Animations & micro-interactions
- [ ] Onboarding flow
- [ ] Invite team members
- [ ] Beta testing setup

---

## Security

### Authentication
- JWT tokens with refresh
- Clerk.dev for multi-role auth
- SSO support (Google, Apple)

### Data Protection
- Row-level security in PostgreSQL
- Users only see their tour data
- Encrypted at rest (AES-256)
- Encrypted in transit (TLS 1.3)

### Compliance
- GDPR data export/deletion
- CCPA compliance
- SOC 2 Type II planned

---

## Scalability

### Current Limits
- 1,000 concurrent users per tour
- 10,000 shows per tour
- 100MB file uploads

### Scaling Plan
- Read replicas for database
- CDN for static assets
- Horizontal scaling with Kubernetes
- Multi-region deployment (US, EU, APAC)

---

## Monitoring

### Metrics
- API response times (p95 < 200ms)
- Mobile app crash rate (< 0.1%)
- Sync success rate (> 99.9%)
- User engagement (DAU/MAU)

### Alerts
- PagerDuty for critical errors
- Slack for warnings
- Weekly usage reports

---

**This architecture supports rapid iteration while maintaining enterprise-grade reliability.**