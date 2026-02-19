# TourFlow — Complete UI Wireframes

## Design Philosophy
**Apple-level polish.** Every interaction feels intentional, every animation purposeful. Dark mode first, with a premium purple-to-blue gradient accent system.

---

## Screen 1: Day Sheet (Main View)
```
┌─────────────────────────────┐
│ 9:41  📶 📡 🔋               │  ← Status Bar
├─────────────────────────────┤
│ TLC WORLD TOUR 2026    ☰   │  ← Tour Name + Menu
├─────────────────────────────┤
│ ○ ○ ● ○ ○ ○ ○              │  ← Date Navigator (pills)
│ Sun Mon Tue Wed Thu Fri Sat  │
│ 16  17  18  19  20  21  22  │
├─────────────────────────────┤
│ ┌─────────────────────────┐ │
│ │ SHOW #23 OF 45    ✓ Conf│ │  ← Show Card
│ │                         │ │
│ │ Madison Square Garden   │ │
│ │ 📍 New York, NY         │ │
│ │                         │ │
│ │ 2PM  4PM  7PM  8:30PM   │ │  ← Key Times
│ │ Load Sound Doors Show   │ │
│ └─────────────────────────┘ │
├─────────────────────────────┤
│ TODAY'S DETAILS        Edit │
├─────────────────────────────┤
│ 🏨 The Times Square EDITION│  ← Info Cards
│    701 7th Ave, New York   │     (swipeable)
│                      ›     │
├─────────────────────────────┤
│ 🚌 8:00 AM — Hotel → Venue │
│    Bus #1 — Driver: Mike   │
│                      ›     │
├─────────────────────────────┤
│ 🍽️ Lunch: 12PM — Venue     │
│    Dinner: Post-show       │
│                      ›     │
├─────────────────────────────┤
│ QUICK ACTIONS               │
│ ┌────┬────┬────┬────┐      │
│ │ 👥 │ 📸 │ ✉️ │ 📞 │      │  ← Action Grid
│ │Guest│Add │Send│Cont│      │
│ │List │Exp │Adv │acts│      │
│ └────┴────┴────┴────┘      │
├─────────────────────────────┤
│ 👤 👤 👤  +12 more          │  ← Team Avatars
├─────────────────────────────┤
│ 📅  🗓️  💰  💬  👤          │  ← Tab Bar
│ Day  Cal  Exp  Chat Prof    │
└─────────────────────────────┘
```

**Interactions:**
- Swipe left/right on content to change dates
- Tap info cards to expand details
- Tap actions for quick tasks
- Pull down to refresh/sync

---

## Screen 2: Calendar View
```
┌─────────────────────────────┐
│ 9:41  📶 📡 🔋               │
├─────────────────────────────┤
│ February 2026           +   │
├─────────────────────────────┤
│ S   M   T   W   T   F   S   │
│     27  28  29  30  31      │
│ 1   2   3   4   5   6   7   │
│ 8   9   10  11  12  13  14  │
│ 15  🎵  17  18  19  🎵  21  │  ← Show icons
│ 22  23  🎵  25  26  27  28  │
├─────────────────────────────┤
│ FILTERS                     │
│ [All] [Confirmed] [Holds]   │  ← Filter Pills
│ [Travel Days] [Day Off]     │
├─────────────────────────────┤
│ THIS MONTH                  │
│ ┌─────────────────────────┐ │
│ │ 🎵 Feb 17 — MSG         │ │  ← List View
│ │    New York, NY         │ │     (alternative)
│ │    Confirmed            │ │
│ └─────────────────────────┘ │
│ ┌─────────────────────────┐ │
│ │ 🚌 Feb 18 — Travel Day  │ │
│ │    New York → Boston    │ │
│ └─────────────────────────┘ │
│ ┌─────────────────────────┐ │
│ │ 🎵 Feb 21 — TD Garden   │ │
│ │    Boston, MA           │ │
│ │    Hold (expires Feb 3) │ │  ← Hold warning
│ └─────────────────────────┘ │
└─────────────────────────────┘
```

**Interactions:**
- Tap date to see day sheet
- Swipe between months
- Tap filter pills to filter view
- Conflicts highlighted in red

---

## Screen 3: Show Detail (Expanded)
```
┌─────────────────────────────┐
│ ← Madison Square Garden   ✓ │
├─────────────────────────────┤
│                             │
│   Madison Square Garden     │
│   New York, NY              │
│   Show #23 of 45            │
│                             │
│   [📋 Copy Day Sheet]       │
│                             │
├─────────────────────────────┤
│ SCHEDULE              Edit  │
│ ┌─────────────────────────┐ │
│ │ 8:00 AM  │ Bus Call     │ │  ← Timeline
│ │ 8:30 AM  │ Leave Hotel  │ │     (vertical)
│ ├──────────┼──────────────┤ │
│ │ 12:00 PM │ Load In      │ │
│ │ 2:00 PM  │ Sound Check  │ │
│ │ 4:00 PM  │ Doors        │ │
│ │ 8:30 PM  │ Show         │ │
│ └─────────────────────────┘ │
├─────────────────────────────┤
│ VENUE INFO                  │
│ 🏟️ 20,000 capacity          │
│ 📞 212-555-0100             │
│ 📧 production@msg.com       │
│ 📍 4 Pennsylvania Plaza     │
│                             │
│ 📎 Tech Pack (PDF)          │  ← Document links
│ 📎 Stage Plot (PDF)         │
│ 📎 Advance Notes (DOC)      │
├─────────────────────────────┤
│ TEAM ON SITE                │
│ 👤 Sarah (PM)  📞 555-0101  │
│ 👤 Mike (FOH)  📞 555-0102  │
│ 👤 Lisa (LD)   📞 555-0103  │
└─────────────────────────────┘
```

---

## Screen 4: Guest List
```
┌─────────────────────────────┐
│ Guest List MSG       +  📤  │  ← Add + Export
├─────────────────────────────┤
│ ┌─────────────────────────┐ │
│ │ 🔍 Search guests...     │ │  ← Search Bar
│ └─────────────────────────┘ │
├─────────────────────────────┤
│ FILTERS                     │
│ [All 45] [AAA 12] [AA 8]   │  ← Pass Type Filter
│ [Guest 20] [Working 5]      │
├─────────────────────────────┤
│ 👤 John Smith               │
│    2 × AAA — Artist Guest   │
│    ✓ Checked In  7:15 PM    │  ← Real-time status
│                             │
│ 👤 Sarah Johnson            │
│    1 × AA — Label           │
│    ⏳ Not Yet Checked In    │
│                             │
│ 👤 Mike Davis               │
│    4 × Guest — Manager      │
│    ✓ Checked In  6:45 PM    │
│                             │
│ + Add Guest...              │
└─────────────────────────────┘
```

**Interactions:**
- Tap to check in with timestamp
- Swipe to edit/delete
- QR code scanner for fast check-in
- Real-time sync with box office

---

## Screen 5: Expense Capture
```
┌─────────────────────────────┐
│ Expenses              +     │
├─────────────────────────────┤
│ Feb 17, 2026                │
│ $1,245.50 / $1,500 budget   │  ← Budget ring
│ ████████████░░░░ 83%        │
├─────────────────────────────┤
│ TODAY'S EXPENSES            │
│                             │
│ 📸 [CAPTURE RECEIPT]        │  ← Camera Button
│                             │
├─────────────────────────────┤
│ 🍽️ Catering                 │
│    TAO Downtown    $247.50  │  ← Parsed from photo
│    📸 receipt_img_001.jpg   │
│    7:30 PM — 4 people       │
│                             │
│ 🚗 Ground Transport         │
│    Parking         $45.00   │
│    📸 receipt_img_002.jpg   │
│                             │
│ ☕ Per Diem                 │
│    Day rate        $75.00   │
│    (auto-calculated)        │
│                             │
│ + Add Manual Expense        │
└─────────────────────────────┘
```

**AI Features:**
- Snap photo → AI reads amount, vendor, date
- Auto-categorizes (food, transport, hotel)
- Per diem auto-calculation
- Flags unusual expenses

---

## Screen 6: Smart Advance
```
┌─────────────────────────────┐
│ ← Smart Advance       Send  │
├─────────────────────────────┤
│                             │
│ To: production@msg.com      │
│ Cc: sarah@tlc.com           │
│                             │
│ Subject: Advance — TLC      │
│          Feb 17 @ MSG       │
│                             │
│ ┌─────────────────────────┐ │
│ │ Hi Team,                │ │  ← AI-Generated
│ │                         │ │
│ │ Advancing for TLC show  │ │
│ │ on Feb 17:              │ │
│ │                         │ │
│ │ • Load In: 12PM         │ │
│ │ • Sound Check: 2PM      │ │
│ │ • Doors: 7PM            │ │
│ │ • Show: 8:30PM          │ │
│ │                         │ │
│ │ Riders attached.        │ │
│ │                         │ │
│ │ Thanks!                 │ │
│ └─────────────────────────┘ │
│                             │
│ [✨ Regenerate] [✏️ Edit]   │
│                             │
│ 📎 Attachments:             │
│ ✅ Stage Plot PDF           │
│ ✅ Input List PDF           │
│ ✅ Hospitality Rider        │
│                             │
│ 🔔 Remind me if no reply    │
│    in 3 days                │
└─────────────────────────────┘
```

**AI Features:**
- Auto-generates from show data
- Learns your writing style
- Tracks responses
- Auto-follows up

---

## Screen 7: Route Optimizer
```
┌─────────────────────────────┐
│ 🗺️ Route Optimizer          │
├─────────────────────────────┤
│                             │
│    [   MAP VIEW   ]         │
│                             │
│    NYC ←── 215mi ──→ BOS    │
│    ●──────────────●         │
│         ↓                   │
│       PHL (92mi)            │
│                             │
│ SUGGESTED ROUTE             │
│ ┌─────────────────────────┐ │
│ │ Current Route  $4,200   │ │  ← Compare routes
│ │ 3 buses × 3 nights      │ │
│ │                         │ │
│ │ Optimized      $3,850   │ │
│ │ 2 buses × 2 nights      │ │
│ │ Save: $350 ✅           │ │
│ └─────────────────────────┘ │
│                             │
│ HOS COMPLIANCE              │
│ ✅ All drives under 10hrs   │
│ ✅ Required rest periods    │
│                             │
│ [Apply Optimized Route]     │
└─────────────────────────────┘
```

---

## Screen 8: Team Chat
```
┌─────────────────────────────┐
│ 💬 TLC Tour Team        👤  │
├─────────────────────────────┤
│ 📌 Pinned: Bus call 8AM!    │
├─────────────────────────────┤
│                             │
│ 👤 Sarah (PM)  10:30 AM     │
│ MSG sound check moved       │
│ to 3PM. Updating now.       │
│                             │
│ 👤 You         10:32 AM     │
│ Got it, thanks!             │
│                             │
│ 👤 Mike (FOH)  10:45 AM     │
│ New console patch in docs.  │
│                             │
│ 📎 patch_list_v2.pdf        │
│                             │
│ 👤 Lisa (LD)   11:00 AM     │
│ Video wall spec changed —   │
│ now 32ft wide               │
│                             │
│ ┌─────────────────────────┐ │
│ │ Type a message...    📎 │ │  ← Input
│ └─────────────────────────┘ │
└─────────────────────────────┘
```

---

## Design System

### Colors
- **Background:** #0a0a0f (primary), #12121a (card), #1a1a25 (elevated)
- **Accent:** Purple #8b5cf6 → Blue #3b82f6 gradient
- **Text:** White (primary), #a1a1aa (secondary), #71717a (tertiary)

### Typography
- **Display:** SF Pro Display, -apple-system
- **Weights:** 400 (body), 500 (medium), 600 (semibold), 700 (bold), 800 (extra bold)
- **Tracking:** -0.02em (headlines), 0.05em (labels)

### Spacing
- 4px base unit
- Cards: 24px radius
- Buttons: 12px radius
- Pills: 16px radius

### Animations
- **Micro:** 0.2s ease (buttons, tabs)
- **Standard:** 0.3s ease (cards, modals)
- **Page:** 0.4s ease (screen transitions)
- **Spring:** bounce for satisfying interactions

### Icons
- Apple SF Symbols style
- Filled for active states
- Outlined for inactive
- 24px standard, 20px small

---

## Key Differentiators from Master Tour

| Master Tour | TourFlow |
|-------------|----------|
| Desktop-first, mobile broken | Mobile-native, swipe gestures |
| Static, dated UI | Animated, alive, responsive |
| Manual data entry | AI-powered automation |
| Cluttered information | Progressive disclosure |
| Generic design | Premium, Apple-level polish |
| Just displays data | Anticipates needs, suggests actions |

---

**This is the vision. Every pixel intentional, every interaction delightful.**