# TourFlow 🎸

**Tour management reimagined.** The first mobile-first, AI-powered tour management platform designed for how tour managers actually work.

> "Night and day different from Master Tour" — The vision

---

## What We Built Overnight

### ✅ 1. Landing Page (`index.html`)
- **Apple-level design** with dark mode aesthetic
- Animated gradient background
- Feature showcase
- Waitlist signup form
- Side-by-side comparison with Master Tour
- **Live at:** `business/tourflow/index.html`

### ✅ 2. Interactive Day Sheet Prototype (`prototype/day-sheet.html`)
- **Fully functional mobile prototype**
- Swipeable date navigation
- Realistic show data (TLC at MSG)
- Interactive info cards
- Quick actions (Guest List, Expenses, Advances, Contacts)
- Smooth animations and micro-interactions
- **Try it:** Open in browser, use mobile view in DevTools

### ✅ 3. Complete UI Wireframes (`docs/UI_WIREFRAMES.md`)
- 8 key screens detailed
- ASCII wireframes for every view
- Design system (colors, typography, spacing)
- Interaction specifications
- Comparison with Master Tour

### ✅ 4. Technical Architecture (`docs/TECHNICAL_ARCHITECTURE.md`)
- Full tech stack (React Native, Node.js, PostgreSQL)
- Database schema
- API structure
- AI feature implementation plan
- 4-week MVP roadmap

---

## The Problem We're Solving

**Master Tour is broken:**
- Mobile app "sucks a bag of dicks" (direct quote from Reddit)
- Can't edit on phone — forced to use laptop
- Clunky, outdated interface from 2010
- No AI, no automation
- Expensive for small/mid-tier acts

**Tour managers need:**
- Mobile-first (they live on their phones)
- AI-powered (automate the boring stuff)
- Actually enjoyable to use
- Affordable

---

## Key Differentiators

| Feature | Master Tour | TourFlow |
|---------|-------------|----------|
| **Mobile** | Broken app | Native, full-featured |
| **Design** | Dated, clunky | Apple-level polish |
| **AI** | None | Route optimizer, smart advances, expense OCR |
| **Offline** | Requires connection | Works in venue basements |
| **Pricing** | $$$ | Freemium, affordable |

---

## 8 Core Features

1. **Smart Day Sheet** — Swipeable, offline, delightful
2. **AI Route Optimizer** — HOS-compliant, budget-aware routing
3. **Smart Advances** — Auto-generated emails with follow-ups
4. **Unified Calendar** — Holds vs confirms, conflict detection
5. **Guest List & QR Codes** — Real-time updates, box office integration
6. **Expense Tracking** — Snap photo, AI reads receipt
7. **Document Hub** — Tech packs, contracts, offline access
8. **Team Chat** — Built-in, channel-based, no more WhatsApp

---

## Demo

### Try the Prototype
1. Open `prototype/day-sheet.html` in your browser
2. Open DevTools (F12)
3. Toggle device toolbar (mobile view)
4. Experience the swipeable day sheet

### View the Landing Page
1. Open `index.html` in your browser
2. See the premium design
3. Compare with Master Tour

---

## Business Model

| Tier | Price | Features |
|------|-------|----------|
| **Free** | $0 | 1 tour, basic features |
| **Pro** | $29/mo | Unlimited tours, AI features, team chat |
| **Enterprise** | $99/mo | Multiple artists, custom integrations, priority support |

**Target:** Small-to-mid touring acts (the "forgotten middle")

---

## Technical Stack

- **Mobile:** React Native + Expo
- **Web:** Next.js 14
- **Backend:** Node.js + Fastify
- **Database:** PostgreSQL (Supabase)
- **AI:** OpenAI GPT-4, Google Maps API
- **Hosting:** Vercel + Railway

---

## Next Steps (If You Want to Build This)

### Immediate (This Week)
- [ ] Set up React Native project
- [ ] Build Day Sheet UI with real data
- [ ] Connect to Supabase
- [ ] Add offline sync

### Short Term (Month 1)
- [ ] AI route optimizer
- [ ] Guest list with QR codes
- [ ] Expense capture
- [ ] Beta testing with 5-10 TMs

### Medium Term (Months 2-3)
- [ ] Full feature set
- [ ] iOS/Android app store launch
- [ ] First paying customers
- [ ] Raise seed round

---

## Files Structure

```
business/tourflow/
├── index.html                    # Landing page
├── README.md                     # This file
├── prototype/
│   └── day-sheet.html           # Interactive demo
├── docs/
│   ├── UI_WIREFRAMES.md         # Complete wireframes
│   └── TECHNICAL_ARCHITECTURE.md # Build plan
└── assets/                      # Images, fonts, etc.
```

---

## Research Summary

**Sources:** Reddit r/TouringMusicians, tourmanager.info, Prism.fm, industry forums

**Key Findings:**
- Master Tour's mobile app is universally hated
- TMs want AI but current tools have none
- Mobile-first is non-negotiable
- Design matters — "Apple-level" is the bar
- Price is a barrier for indie acts

**Competitors:**
- GigSheets (early stage)
- Daysync (new entrant)
- onetour (simple alternative)
- YourTempo (day-of-show focus)

**Opportunity:** No one has nailed mobile + AI + design. That's TourFlow.

---

## The Vision

> **"The first tour management app that doesn't suck."**

Built by someone who understands the road. Every feature saves time. Every interaction delights. AI handles the boring stuff. You focus on the show.

---

**Built overnight by Spike — February 17-18, 2026**

Ready to change how tours are managed?