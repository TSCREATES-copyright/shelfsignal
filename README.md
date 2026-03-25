<div align="center">

<br />

```
 ███████╗██╗  ██╗███████╗██╗     ███████╗███████╗██╗ ██████╗ ███╗   ██╗ █████╗ ██╗     
 ██╔════╝██║  ██║██╔════╝██║     ██╔════╝██╔════╝██║██╔════╝ ████╗  ██║██╔══██╗██║     
 ███████╗███████║█████╗  ██║     █████╗  ███████╗██║██║  ███╗██╔██╗ ██║███████║██║     
 ╚════██║██╔══██║██╔══╝  ██║     ██╔══╝  ╚════██║██║██║   ██║██║╚██╗██║██╔══██║██║     
 ███████║██║  ██║███████╗███████╗██║     ███████║██║╚██████╔╝██║ ╚████║██║  ██║███████╗
 ╚══════╝╚═╝  ╚═╝╚══════╝╚══════╝╚═╝     ╚══════╝╚═╝ ╚═════╝ ╚═╝  ╚═══╝╚═╝  ╚═╝╚══════╝
```

<br />

### 🏠 Household Restock Intelligence. Zero Backend. Instant Clarity Every Week.

<br />

[![License](https://img.shields.io/badge/License-MIT-2dd4bf?style=for-the-badge&logoColor=white)](./LICENSE)
[![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-5.0+-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Zero Backend](https://img.shields.io/badge/Backend-None-22c55e?style=for-the-badge&logoColor=white)]()
[![Local First](https://img.shields.io/badge/Storage-Local_First-f59e0b?style=for-the-badge&logoColor=white)]()
[![Offline Ready](https://img.shields.io/badge/Offline-Ready-6366f1?style=for-the-badge&logoColor=white)]()
[![Author](https://img.shields.io/badge/Author-®TSCREATES-0ea5e9?style=for-the-badge&logoColor=white)]()

<br />

> **ShelfSignal is not a shopping list.**
> It is a deterministic household restock intelligence system that calculates exactly when every item in your home will run out, ranks what to buy first, and bundles your shopping into an efficient list — entirely in your browser, with no server, no account, and no guessing.

<br />

---

</div>

<br />

## 📋 Table of Contents

| # | Section | Description |
|---|---------|-------------|
| 01 | [🚀 Value Proposition](#-value-proposition) | What ShelfSignal is and why it matters |
| 02 | [💥 Why This Exists](#-why-this-exists) | The real household pain it eliminates |
| 03 | [🎯 Who It's For](#-who-its-for) | Your exact user profile |
| 04 | [✨ Core Features](#-core-features) | Every capability, clearly explained |
| 05 | [🧠 How It Works](#-how-it-works) | The deterministic engine loop |
| 06 | [📸 Interface Preview](#-interface-preview) | Dashboard zones and layout |
| 07 | [🖥️ Interface Wireframe](#️-interface-wireframe) | Full cockpit layout diagram |
| 08 | [📊 Example Output](#-example-output) | Raw input → forecast → restock action |
| 09 | [⚡ Quick Start](#-quick-start) | Running in under 60 seconds |
| 10 | [🗂️ Project Structure](#️-project-structure) | Full file architecture |
| 11 | [⚙️ System Modules](#️-system-modules) | The six deterministic core systems |
| 12 | [🔬 Deterministic Engine](#-deterministic-engine) | How forecasting actually works |
| 13 | [📐 Data Model](#-data-model) | TypeScript types and storage schema |
| 14 | [🔁 Retention & Habit Loop](#-retention--habit-loop) | Why users return every week |
| 15 | [🔄 Weekly Reset Workflow](#-weekly-reset-workflow) | The Sunday ritual that makes it sticky |
| 16 | [🧩 Tech Stack](#-tech-stack) | What powers ShelfSignal |
| 17 | [🧪 Testing Strategy](#-testing-strategy) | Unit tests for the deterministic engine |
| 18 | [🗺️ Roadmap](#️-roadmap) | What comes after MVP |
| 19 | [💎 Pro Tier](#-pro-tier) | One-time unlock. No subscription. |
| 20 | [🔬 Common Use Cases](#-common-use-cases) | Real household scenarios |
| 21 | [❌ What ShelfSignal Is Not](#-what-shelfsignal-is-not) | Scope boundaries |
| 22 | [🌐 Why Local-Only Matters](#-why-local-only-matters) | The zero-backend philosophy |
| 23 | [🤝 Contributing](#-contributing) | How to contribute |
| 24 | [📄 License & Author](#-license--author) | MIT + ®TSCREATES |

<br />

---

<br />

## 🚀 Value Proposition

<br />

ShelfSignal solves the most invisible recurring problem in every household: **you never know what's about to run out until it already has.**

Milk is gone. Toilet paper is on its last roll. The dish soap ran out yesterday. You bought three bottles of shampoo last month and forgot you had them. These are not rare events — they happen every week, in every household, costing money, time, and mental load.

ShelfSignal eliminates that problem at the source.

<br />

```
Without ShelfSignal                  With ShelfSignal
─────────────────────────────────    ─────────────────────────────────────────
Relying on memory to track stock →   Every item tracked with a depletion date
Discovering empty pantry mid-week →  Urgency board shows what runs out first
Rebuying things already in stock  →  Inventory board prevents duplicate buys
Shopping without a priority plan  →  Ranked restock list ready before you go
Guessing what to buy this week    →  "Buy now / soon / later" sorted by data
Losing track of household cycles  →  Weekly reset ritual builds the habit
```

<br />

**What ShelfSignal delivers in under 10 seconds:**

- ✅ Depletion dates for every tracked household item
- ✅ Urgency ranking — critical, high, medium, low — calculated by the engine
- ✅ A ranked restock list sorted by what runs out first
- ✅ Shopping bundles that group related items for efficient store trips
- ✅ A household profile that makes predictions smarter over time
- ✅ Zero backend, zero accounts, zero cloud dependency — runs in your browser

<br />

**The value is not just "track items."**
The value is: **know exactly what to buy before you run out, every single week.**

<br />

---

<br />

## 💥 Why This Exists

<br />

### Household stock depletion is invisible until it becomes a crisis.

It doesn't happen all at once. It happens gradually — one item at a time — until you're standing in the kitchen at 7am without coffee filters, or running to the pharmacy because you forgot to restock cold medicine.

The problem is not laziness. It's that household inventory management is genuinely hard to track mentally across dozens of items with different consumption rates, different shelf lives, and different household usage patterns.

<br />

#### What unmanaged household stock actually looks like:

```
A typical week without a system:
───────────────────────────────────────────────────────────────
  Monday     →  Discover the shampoo is almost gone
  Tuesday    →  Run out of dish soap mid-wash
  Wednesday  →  Buy toilet paper — already had four rolls
  Thursday   →  Out of coffee. Emergency gas station stop.
  Friday     →  Find three duplicate bottles under the sink
  Saturday   →  Forget laundry detergent on the grocery run
  Sunday     →  Start over. Same chaos. Same problem.
───────────────────────────────────────────────────────────────
```

<br />

This is not hypothetical. This is the default outcome for every household that relies on memory instead of a system.

<br />

#### The real cost of no system:

| Problem | Impact |
|---------|--------|
| Relying on memory | Essential items run out at the worst time |
| No depletion tracking | Surprises instead of planned restocks |
| No priority ranking | Wasted store trips for the wrong items |
| No bundle grouping | Multiple inefficient shopping runs |
| Duplicate buying | Wasted money on items already in stock |
| No household profile | Generic guesses instead of accurate forecasts |

<br />

#### What you need is not another app with a checklist.

You need a **deterministic restock intelligence system** — one that calculates depletion from real usage data, ranks urgency automatically, bundles shopping efficiently, and gets smarter every week as you keep using it.

That is exactly what ShelfSignal is built to be.

<br />

---

<br />

## 🎯 Who It's For

<br />

ShelfSignal was built for people who manage recurring household consumption and want fewer surprises.

<br />

### 🏡 Home Organizers

You track everything. You want a system that matches your standards — structured, reliable, and easy to maintain. ShelfSignal gives you a deterministic dashboard that behaves exactly like the organized home system you already run in your head, but automated.

ShelfSignal becomes the digital version of your household control center.

<br />

### 👨‍👩‍👧 Parents

You manage consumption for multiple people across groceries, toiletries, cleaning supplies, snacks, medications, and school supplies. Keeping track mentally is exhausting. Running out of something the kids need creates real friction.

ShelfSignal scales forecasts by household size automatically, so "4 people" means faster depletion rates, higher urgency thresholds, and smarter restock timing — without manual adjustment.

<br />

### 🥗 Meal Planners

Your pantry staples are the backbone of your meal prep. Running low on rice, olive oil, or pasta disrupts every meal plan downstream. ShelfSignal tracks your pantry items with usage rates tied to how quickly you actually go through them.

ShelfSignal makes pantry depletion predictable, so your meal plans never get blindsided by an empty shelf.

<br />

### 💰 Budget-Conscious Households

Duplicate buying wastes money. Emergency convenience store runs waste money. Buying the wrong item on a grocery run because you couldn't remember the stock level wastes money. ShelfSignal eliminates all three.

Every restock decision is driven by data, not guesswork — so you buy what you need, when you need it, and not a moment before.

<br />

### 🧠 ADHD Productivity Users

Working memory and household tracking are a difficult combination. ShelfSignal removes the mental overhead entirely. You don't have to remember what's running low — the urgency board tells you. You don't have to plan your shopping list — the priority engine builds it.

ShelfSignal is a reliable external system that holds the household state you can't hold in your head.

<br />

### 🔁 Repeat Buyers

You buy the same things every month. Toilet paper, dish soap, laundry detergent, coffee, pet food, vitamins. The timing is always slightly off. ShelfSignal tracks your recurring consumption patterns and tells you exactly when to reorder — not too early, not too late.

ShelfSignal turns repeat buying from a chore into a five-minute weekly ritual.

<br />

---

<br />

## ✨ Core Features

<br />

Every feature in ShelfSignal exists because it solves a real, recurring household problem. Here is what each one does and why it matters.

<br />

### 📦 Inventory Tracker

**→ What it does:** Creates and maintains a local record for every household item. Stores item name, category, quantity on hand, unit type, usage rate, reorder threshold, shelf-life class, and criticality level.

**→ What it prevents:** Relying on memory to track what you have, what you're running low on, and what is already gone.

**→ Outcome:** A structured, persistent household inventory — always up to date, always local, always available offline.

<br />

### 📉 Depletion Forecast Engine

**→ What it does:** Calculates the exact number of days remaining before each item runs out, based on quantity on hand, household-adjusted usage rate, shelf-life modifier, and usage preset. Produces an estimated depletion date for every tracked item.

**→ What it prevents:** Discovering an empty item unexpectedly because no one was tracking consumption velocity.

**→ Outcome:** A precise, always-current forecast — "toilet paper runs out in 4 days" — that removes all guesswork from restocking decisions.

```
Urgency Bands:
──────────────────────────────────────────────────────────
  80–100  ████████████████  🔴  Critical — Restock immediately
  60– 79  █████████████░░░  🟠  High — Buy this week
  30– 59  ████████░░░░░░░░  🟡  Medium — Monitor this week
   0– 29  ████░░░░░░░░░░░░  🟢  Low — Not urgent yet
──────────────────────────────────────────────────────────
```

<br />

### 🎯 Restock Priority Board

**→ What it does:** Sorts every tracked item by urgency score, calculated from days remaining, category criticality, threshold proximity, shelf-life type, and household size. Surfaces the most urgent items at the top of the board automatically.

**→ What it prevents:** Spending time figuring out which items to buy first, or worse — going shopping and buying the wrong things.

**→ Outcome:** A ranked action board that answers "what should I buy first?" in one glance, every single time.

<br />

### 🛒 Shopping Grouping Assistant

**→ What it does:** Bundles urgent items into shopping groups by category, store aisle adjacency, co-purchase patterns, and shared urgency tier. Generates an efficient "buy now / soon / later" shopping structure.

**→ What it prevents:** Inefficient shopping trips where you come home with half of what you needed, or make multiple separate runs for related items.

**→ Outcome:** A pre-organized shopping list with items already grouped the way you'd shop them in a real store — ready before you leave the house.

Built-in bundle examples:

| Bundle Group | Items |
|-------------|-------|
| 🍽️ Pantry Staples | Rice + pasta + oats + flour |
| 🛁 Bath & Body | Shampoo + conditioner + soap + body wash |
| 🦷 Oral Care | Toothpaste + floss + mouthwash |
| 🧹 Cleaning | Detergent + dish soap + surface spray |
| 🐾 Pet Supplies | Pet food + treats + litter |
| ☕ Morning Routine | Coffee + filters + creamer |
| 🧻 Household Essentials | Toilet paper + paper towels + tissues |

<br />

### 🏠 Household Profile System

**→ What it does:** Stores household size, default usage patterns, critical item categories, preferred reorder thresholds, and saved presets. Uses this context to adjust every depletion forecast automatically.

**→ What it prevents:** Generic, one-size-fits-all forecasts that don't reflect how a specific household actually consumes.

**→ Outcome:** Forecasts that feel personal — because they account for your household size, your consumption habits, and your preferred restocking cadence.

<br />

### 🛍️ Shopping Mode

**→ What it does:** Collapses the dashboard into a focused buying view. Bundle chips become prominent, completed items can be checked off, "buy now" items move to the top, and the interface strips away everything that isn't relevant in the store.

**→ What it prevents:** Trying to navigate a full inventory dashboard while walking through a grocery store.

**→ Outcome:** A clean, check-as-you-go shopping interface that turns the restock list into an actionable store companion.

<br />

### 🕐 History Panel

**→ What it does:** Records item snapshots, previous quantities, restock events, and forecast states over time. Lets users reload previous states, review depletion patterns, and compare week-over-week consumption.

**→ What it prevents:** Losing context on how consumption has changed, and starting from scratch every week without any historical baseline.

**→ Outcome:** A growing household record that makes forecasts more accurate over time and gives users visibility into their own consumption patterns.

<br />

### 🔐 Local-Only Pro Gate

**→ What it does:** Controls feature access using a local license code and locally persisted unlock state. No server call. No account. Activates instantly after code entry.

**→ What it prevents:** Needing a cloud account, subscription billing, or server infrastructure to access premium features.

**→ Outcome:** One-time purchase. Lifetime access. No monthly fees. No data leaving your device.

<br />

---

<br />

## 🧠 How It Works

<br />

ShelfSignal is powered by a **deterministic processing loop**. The same input always produces the same output. No AI guessing. No hidden model. No external service. Pure arithmetic and transparent rules.

<br />

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                      THE SHELFSIGNAL ENGINE LOOP                             │
└──────────────────────────────────────────────────────────────────────────────┘

  ┌──────────────────┐
  │   USER INPUT     │  → Item name + quantity + usage rate + category
  └────────┬─────────┘    + household size + reorder threshold + shelf-life
           │
           ▼
  ┌──────────────────────────┐
  │     INPUT HANDLER        │  → trim text · coerce numbers · apply defaults
  └──────────┬───────────────┘    → normalize units · clamp invalid ranges
             │                    → reject malformed data
             ▼
  ┌──────────────────────────┐
  │    VALIDATION SYSTEM     │  → item name present?
  └──────────┬───────────────┘    → quantity non-negative?
             │                    → usage rate > 0?
             ▼                    → threshold within safe range?
  ┌──────────────────────────┐
  │     CORE ENGINE          │  → effectiveUsageRate = baseRate
  └──────────┬───────────────┘      × householdMultiplier
             │                      × shelfLifeModifier
             ▼                      × presetModifier
  ┌──────────────────────────┐
  │   DEPLETION CALCULATOR   │  → daysRemaining = quantityOnHand
  └──────────┬───────────────┘      / effectiveUsageRate
             │                    → estimatedDepletionDate
             ▼
  ┌──────────────────────────┐
  │    URGENCY SCORER        │  → score = f(daysRemaining, criticality,
  └──────────┬───────────────┘      threshold delta, shelf-life, bundleWeight)
             │                    → urgencyLabel: critical / high / medium / low
             ▼
  ┌──────────────────────────┐
  │   BUNDLE HEURISTICS      │  → group by category adjacency
  └──────────┬───────────────┘    → group by co-purchase pattern
             │                    → group by shared urgency tier
             ▼                    → assign shoppingBucket
  ┌──────────────────────────┐
  │   OUTPUT PROCESSOR       │  → format depletion date
  └──────────┬───────────────┘    → shape dashboard cards
             │                    → generate restock labels
             ▼                    → prepare bundle chips
  ┌──────────────────────────┐
  │   FORECAST RESULT        │  → daysRemaining · urgencyScore · urgencyLabel
  └──────────┬───────────────┘    → restockNeeded · restockPriority
             │                    → bundleGroup · shoppingBucket · flags
             ▼
  ┌──────────────────────────┐
  │   STORAGE MANAGER        │  → LocalStorage: settings, theme, profile ID,
  └──────────────────────────┘      premium flag, onboarding state
                                  → IndexedDB: inventory items, history,
                                    snapshots, templates, archives
```

<br />

### The Four Engine Questions

Every calculation is designed to answer exactly four questions:

```
Question 1: How long until this item runs out?
  → daysRemaining = quantityOnHand / effectiveUsageRate

Question 2: How urgent is it?
  → urgencyScore = weighted combination of time, criticality, threshold proximity

Question 3: Should it be restocked now?
  → restockNeeded = daysRemaining <= reorderThreshold

Question 4: What should it be grouped with?
  → bundleGroup = determined by category, co-purchase patterns, urgency tier
```

<br />

### The Household Multiplier

Usage scales with household size using fixed bands — consistent, predictable, adjustable:

```
Household Size    Multiplier    Effect on Forecast
──────────────────────────────────────────────────
  1 person      →  ×1.0         Baseline usage rate
  2–3 people    →  ×1.6         Moderate consumption increase
  4–5 people    →  ×2.4         Stronger depletion pace
  6+ people     →  ×3.2         High consumption, tighter thresholds
──────────────────────────────────────────────────
```

<br />

### The Shelf-Life Modifier

Different item classes behave differently under urgency pressure:

```
Shelf-Life Class    Modifier    Behavior
────────────────────────────────────────────────────────────
  Perishable      →  ×1.3       Urgency pulled forward — act sooner
  Semi-perishable →  ×1.0       Standard urgency calculation
  Durable         →  ×0.8       Urgency slightly delayed — more tolerance
────────────────────────────────────────────────────────────
```

<br />

### The Criticality Modifier

Essential item categories receive priority weighting that lifts their urgency score regardless of raw depletion timing:

```
Essential items:  toilet paper · soap · toothpaste · detergent
                  pet food · staple groceries · medications
                  → Criticality boost applied to urgency score
                  → Reorder threshold automatically tighter
                  → Always surfaces in top restock suggestions
```

<br />

### The Decision Tree

```
Item changes state → engine re-evaluates →

  IF daysRemaining < reorderThreshold
    → mark restockNeeded = true
    → push to active restock board

  IF category is essential AND near threshold
    → mark urgencyLabel = 'critical' or 'high'
    → surface in top 5 priority cards

  IF shelfLifeType is perishable AND usage is steady
    → pull depletion date forward by shelf-life modifier

  IF item shares a bundle with another urgent item
    → group together in same shoppingBucket

  IF quantityOnHand > threshold × 2
    → downgrade urgency to low or medium
    → suppress from active buy-now list

  IF item is archived
    → exclude from active board, retain in history
```

<br />

---

<br />

## 📸 Interface Preview

<br />

> 📷 Screenshots will be added as the product ships.

<br />

| View | Description |
|------|-------------|
| `[ Screenshot: Household Inventory Dashboard ]` | Main inventory board with depletion bars and urgency badges |
| `[ Screenshot: Depletion Forecast Panel ]` | Right-panel forecasts showing days remaining per item |
| `[ Screenshot: Restock Priority Board ]` | Urgency-ranked restock list — critical to low |
| `[ Screenshot: Shopping Grouping View ]` | Bundle chips organized by category and co-purchase pattern |
| `[ Screenshot: Shopping Mode ]` | Collapsed buy-ready view with checkoff controls |
| `[ Screenshot: Household Profile Setup ]` | Household size, category presets, and threshold defaults |
| `[ Screenshot: History Panel ]` | Past snapshots, restock events, and consumption timeline |
| `[ Screenshot: Pro Unlock Screen ]` | Calm, confident upgrade modal — no fake urgency |

<br />

---

<br />

## 🖥️ Interface Wireframe

<br />

ShelfSignal's UI is structured as a **household restock cockpit** — four zones, each with a single responsibility.

<br />

### Full Dashboard Layout

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  🏠 ShelfSignal          [🏡 My Household ▼]  [🔍 Search]  [🛍️ Shop Mode]  ⚙️ │
└──────────────────────────────────────────────────────────────────────────────┘

┌────────────────────────┐  ┌──────────────────────────────┐  ┌───────────────┐
│                        │  │                              │  │               │
│  📂 CATEGORIES         │  │  📦 INVENTORY BOARD          │  │ 🎯 RESTOCK    │
│  ─────────────────     │  │  ─────────────────────────   │  │ PRIORITY      │
│                        │  │                              │  │ ─────────────  │
│  🍽️  Kitchen           │  │  Toilet Paper                │  │               │
│  🛁  Bath              │  │  ████████░░  8 days left     │  │ 🔴 CRITICAL   │
│  🧹  Cleaning          │  │  Qty: 1 roll  [−] [+]        │  │               │
│  💊  Health            │  │  ⚠ Restock now               │  │ Toilet Paper  │
│  🐾  Pets              │  │  ─────────────────────────   │  │ 8 days  🔴    │
│  🏠  Household         │  │                              │  │               │
│  ➕  Add Category      │  │  Coffee                      │  │ Coffee        │
│                        │  │  ██████░░░░  12 days left    │  │ 12 days 🟠    │
│  ─────────────────     │  │  Qty: 200g    [−] [+]        │  │               │
│                        │  │  ↑ Buy this week             │  │ Dish Soap     │
│  🔢 Urgency Filter     │  │  ─────────────────────────   │  │ 14 days 🟠    │
│                        │  │                              │  │               │
│  🔴 Critical  (2)      │  │  Dish Soap                   │  │ ─────────────  │
│  🟠 High      (3)      │  │  ██████░░░░  14 days left    │  │               │
│  🟡 Medium    (5)      │  │  Qty: 180ml   [−] [+]        │  │ 🟠 HIGH       │
│  🟢 Low       (12)     │  │  ↑ Buy this week             │  │               │
│                        │  │  ─────────────────────────   │  │ Shampoo       │
│  ─────────────────     │  │                              │  │ 18 days 🟠    │
│                        │  │  Shampoo                     │  │               │
│  📅 Sort By            │  │  ███████░░░  18 days left    │  │ Laundry Det.  │
│                        │  │  Qty: 300ml   [−] [+]        │  │ 21 days 🟠    │
│  · Depletion Date      │  │  Soon — monitor              │  │               │
│  · Urgency Score       │  │  ─────────────────────────   │  │ Toothpaste    │
│  · Category            │  │                              │  │ 24 days 🟠    │
│  · Recently Updated    │  │  Laundry Detergent           │  │               │
│                        │  │  ████████░░  21 days left    │  │ ─────────────  │
└────────────────────────┘  │  Qty: 1.2L    [−] [+]        │  │               │
                            │  Soon — monitor              │  │ 🛒 BUNDLES    │
                            │  ─────────────────────────   │  │               │
                            │                              │  │ 🧻 Essentials │
                            │  [ + Add Item ]              │  │ TP + Tissues  │
                            │                              │  │               │
                            └──────────────────────────────┘  │ 🛁 Bath       │
                                                               │ Shampoo+Soap  │
                                                               │               │
                                                               └───────────────┘

┌──────────────────────────────────────────────────────────────────────────────┐
│  🕐 HISTORY & RECENT UPDATES                          [ View All ] [ Clear ] │
│  ────────────────────────────────────────────────────────────────────────    │
│  Toilet Paper    Updated 2 days ago    8 days left    🔴 Critical  [Load]   │
│  Coffee          Updated 4 days ago   12 days left    🟠 High      [Load]   │
│  Dish Soap       Updated 1 week ago   14 days left    🟠 High      [Load]   │
└──────────────────────────────────────────────────────────────────────────────┘
```

<br />

### Tab Navigation

ShelfSignal organizes its workspace into focused tabs:

```
[ 📦 Inventory ] [ 📉 Forecast ] [ 🎯 Restock ] [ 🛒 Shopping ] [ 🕐 History ] [ ⚙️ Settings ]
```

| Tab | Icon | Purpose |
|-----|------|---------|
| Inventory | 📦 | Full household item board — the main workspace |
| Forecast | 📉 | Depletion timeline view sorted by estimated run-out date |
| Restock | 🎯 | Urgency-ranked action board — what to buy first |
| Shopping | 🛒 | Bundle grouping view — items organized for efficient shopping |
| History | 🕐 | Past snapshots, restock events, consumption patterns |
| Settings | ⚙️ | Household profile, preferences, data controls, Pro unlock |

<br />

### Shopping Mode Layout

When shopping mode is active, the interface collapses into a store-ready view:

```
┌──────────────────────────────────────────────────┐
│  🛍️ SHOPPING MODE                    [Exit Mode] │
├──────────────────────────────────────────────────┤
│                                                  │
│  🔴 BUY NOW                                      │
│  ─────────────────────────                       │
│  ☐  Toilet Paper             8 days  🔴          │
│  ☐  Coffee                  12 days  🟠          │
│                                                  │
│  🟠 BUY THIS WEEK                                │
│  ─────────────────────────                       │
│  ☐  Dish Soap               14 days  🟠          │
│  ☐  Shampoo                 18 days  🟠          │
│  ☐  Laundry Detergent       21 days  🟠          │
│                                                  │
│  🟡 MONITOR                                      │
│  ─────────────────────────                       │
│  ☐  Toothpaste              24 days  🟡          │
│  ☐  Rice                   28 days  🟡          │
│                                                  │
│  🛒 BUNDLES                                      │
│  ─────────────────────────                       │
│  [ 🧻 Essentials Bundle ]   [ 🛁 Bath Bundle ]   │
│  [ 🍽️ Pantry Bundle    ]   [ 🐾 Pet Bundle   ]   │
│                                                  │
└──────────────────────────────────────────────────┘
```

<br />

### Visual Feedback Language

ShelfSignal uses four visual states to communicate urgency instantly:

```
🔴 Red     — Critical. Restock immediately. Score 80–100.
🟠 Orange  — High urgency. Buy this week. Score 60–79.
🟡 Yellow  — Medium. Monitor. Score 30–59.
🟢 Green   — Low urgency. Not needed yet. Score 0–29.

████████░░  Depletion bar — fills as stock runs down
[−] [+]     Inline quantity steppers — update in place
🔒 Lock     Pro-only feature gate
✅ Check    Validation passed / item saved
⚠ Warning   Soft flag — item approaching threshold
```

<br />

---

<br />

## 📊 Example Output

<br />

Here is a complete before-and-after example showing exactly what ShelfSignal does with a raw item input.

<br />

### Raw Item Input

```
Item Name       :  toilet paper
Category        :  household
Quantity        :  1 roll
Unit            :  count
Usage Rate      :  0.5 rolls/day
Household Size  :  3 people
Reorder At      :  3 days remaining
Shelf Life      :  durable
Criticality     :  essential
```

<br />

### After Normalization (InputHandler)

```
name            →  "Toilet Paper"
categoryId      →  "household"
quantityOnHand  →  1
unit            →  "count"
usageRate       →  0.5 (rolls/day baseline)
householdSize   →  3
reorderThreshold →  3
shelfLifeType   →  "durable"
criticality     →  "essential"
```

<br />

### Engine Calculation

```
householdMultiplier    =  1.6  (for 2–3 people)
shelfLifeModifier      =  0.8  (durable → less urgency pull)
effectiveUsageRate     =  0.5 × 1.6 × 0.8  =  0.64 rolls/day
daysRemaining          =  1 / 0.64  =  1.56 days  ≈  1 day
estimatedDepletionDate =  today + 1 day
```

<br />

### Urgency Scoring

```
Days remaining score    →   5 / 100  (almost gone)
Criticality boost       →  +35       (essential category)
Threshold delta         →  +30       (already below reorder point)
Shelf-life weight       →  +10       (durable still pulls slightly)
──────────────────────────────────────
Urgency Score           →   80 / 100
Urgency Label           →   🔴 CRITICAL
```

<br />

### Final Forecast Result

```
┌─────────────────────────────────────────────────────────┐
│  SHELF SIGNAL FORECAST                                  │
├─────────────────────────────────────────────────────────┤
│  Item             Toilet Paper                          │
│  Days Remaining   ~1 day                                │
│  Depletes On      Tomorrow                              │
│  Urgency Score    80 / 100                              │
│  Urgency Label    🔴 CRITICAL                           │
│  Restock Needed   ✅ Yes — immediate                    │
│  Restock Priority #1 on active board                    │
├─────────────────────────────────────────────────────────┤
│  Bundle Group     🧻 Household Essentials               │
│  Shopping Bucket  BUY NOW                               │
│  Bundle Pairs     Toilet Paper + Paper Towels + Tissues │
├─────────────────────────────────────────────────────────┤
│  ⚠  FLAGS                                              │
│  → Already past reorder threshold                       │
│  → Essential category — top priority override           │
│  → Suggest buying in bulk (pack format)                 │
└─────────────────────────────────────────────────────────┘
```

<br />

### Comparison: Before vs After

| Field | Raw Input | ShelfSignal Output |
|-------|-----------|-------------------|
| Quantity | `1 roll` | `1 count` normalized |
| Days remaining | Unknown | `~1 day` calculated |
| Urgency | Not tracked | `🔴 Critical (80/100)` |
| Shopping plan | Manual guess | `BUY NOW — top of list` |
| Bundle group | None | `🧻 Household Essentials` |
| Restock action | Reactive | `Proactive — before it's gone` |

<br />

### Second Example — A Low-Urgency Item

```
Item Name       :  Rice
Category        :  kitchen
Quantity        :  2 kg
Unit            :  g (2000g on hand)
Usage Rate      :  100g/day
Household Size  :  2 people
Reorder At      :  5 days remaining
Shelf Life      :  durable
Criticality     :  normal

effectiveUsageRate  =  100 × 1.6 × 0.8  =  128g/day
daysRemaining       =  2000 / 128  =  15.6 days
Urgency Score       →  28 / 100
Urgency Label       →  🟢 Low — not urgent
Shopping Bucket     →  "Monitor / Later"
Bundle Group        →  🍽️ Pantry Staples (rice + pasta + oats)
```

<br />

---

<br />

## ⚡ Quick Start

<br />

ShelfSignal is entirely browser-based. There is no backend to configure, no database to spin up, and no environment variables to manage.

<br />

### Prerequisites

```
Node.js  ≥ 18
npm      ≥ 9  (or pnpm / yarn)
```

<br />

### Install & Run

```bash
# 1. Clone the repository
git clone https://github.com/tscreates/shelfsignal.git

# 2. Navigate into the project
cd shelfsignal

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

<br />

### Open the App

```
http://localhost:5173
```

The app loads instantly. No login. No onboarding wall. No account required. Add your first item and see a depletion forecast in under 10 seconds.

<br />

### Build for Production

```bash
# Create an optimized static build
npm run build

# Preview the production build locally
npm run preview
```

Output is a completely static bundle. Deploy it anywhere: Vercel, Netlify, Cloudflare Pages, or your own host. No server required.

<br />

### Deploy in 60 Seconds (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy directly
vercel --prod
```

<br />

### Deploy with Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build and deploy
npm run build && netlify deploy --prod --dir=dist
```

<br />

### Run Tests

```bash
# Unit tests (Vitest)
npm run test

# Type checking
npm run typecheck

# Lint
npm run lint
```

<br />

---

<br />

## 🗂️ Project Structure

<br />

ShelfSignal follows a strict three-layer architecture. Components never contain forecasting logic. Systems never import React. Every boundary is enforced by convention and file location.

<br />

```
shelfsignal/
│
├── public/
│   ├── favicon.svg              # Shelf icon — teal dots, red alert ring, cream bg
│   ├── favicon.ico              # Multi-size export from master SVG
│   └── og-image.png             # Social sharing preview card
│
├── src/
│   │
│   ├── App.tsx                  # Root app shell + panel orchestration
│   ├── main.tsx                 # Entry point + IndexedDB init
│   │
│   ├── components/
│   │   │
│   │   ├── layout/
│   │   │   ├── AppShell.tsx         # Outer layout + theme provider
│   │   │   ├── TopBar.tsx           # Header: profile selector, search, shopping toggle
│   │   │   ├── CategorySidebar.tsx  # Left nav: category list + urgency filters
│   │   │   ├── SplitPaneLayout.tsx  # Main content area split: board + rail
│   │   │   ├── ModalHost.tsx        # Global modal mounting point
│   │   │   └── SettingsDrawer.tsx   # Slide-in settings panel
│   │   │
│   │   ├── dashboard/
│   │   │   ├── InventoryBoard.tsx   # Main item grid — cards with depletion bars
│   │   │   ├── ForecastPanel.tsx    # Depletion timeline sorted by run-out date
│   │   │   ├── RestockRail.tsx      # Right-side urgency priority list
│   │   │   ├── ShoppingListPanel.tsx  # Shopping mode + bundle chips
│   │   │   └── HistoryPanel.tsx     # Past snapshots and restock events
│   │   │
│   │   ├── tools/
│   │   │   ├── ItemEditor.tsx           # Add/edit item form
│   │   │   ├── UsagePresetPicker.tsx    # Preset selector for usage rates
│   │   │   ├── HouseholdProfilePanel.tsx  # Household size + category presets
│   │   │   ├── ShoppingMode.tsx         # Shopping mode toggle + check-off view
│   │   │   ├── BulkAdjustTool.tsx       # Batch quantity update tool
│   │   │   ├── RestockSummary.tsx       # Post-shop quantity reset helper
│   │   │   └── CategoryManager.tsx      # Custom category editor
│   │   │
│   │   ├── modals/
│   │   │   ├── UpgradeModal.tsx         # Pro unlock prompt
│   │   │   ├── AddItemModal.tsx         # Quick-add item flow
│   │   │   ├── ConfirmDeleteModal.tsx   # Archive/delete confirmation
│   │   │   └── OnboardingModal.tsx      # First-run welcome + setup
│   │   │
│   │   └── ui/
│   │       ├── Button.tsx           # Base button — variants: primary, ghost, danger
│   │       ├── Badge.tsx            # Status badge — urgency color-coded
│   │       ├── QuantityStepper.tsx  # Inline +/− quantity control
│   │       ├── CategoryChip.tsx     # Category pill with icon
│   │       ├── UrgencyBadge.tsx     # Critical / High / Medium / Low badge
│   │       ├── DepletionBar.tsx     # Horizontal fill bar — empties as stock drops
│   │       ├── ToggleSwitch.tsx     # Binary toggle — shopping mode, compact view
│   │       ├── SearchInput.tsx      # Controlled search with debounce
│   │       ├── ActionChip.tsx       # Compact clickable action button
│   │       ├── Card.tsx             # Base content card container
│   │       ├── Tooltip.tsx          # Hover tooltip for item details
│   │       └── Toast.tsx            # Transient feedback notification
│   │
│   ├── systems/                     # ← Pure logic. Zero React. Zero side effects.
│   │   ├── CoreEngine.ts            # Main orchestration — runs full forecast pipeline
│   │   ├── InputHandler.ts          # Normalization + sanitization + defaults
│   │   ├── OutputProcessor.ts       # UI-ready output shapes + label generation
│   │   ├── StorageManager.ts        # LocalStorage + IndexedDB abstraction
│   │   ├── MonetizationManager.ts   # Feature gating + local unlock logic
│   │   └── ValidationSystem.ts      # Data integrity + safety checks
│   │
│   ├── systems/engines/             # Supporting pure calculation modules
│   │   ├── depletionEngine.ts       # Core depletion arithmetic
│   │   ├── urgencyScorer.ts         # Multi-factor urgency score calculator
│   │   ├── bundleHeuristics.ts      # Shopping bundle grouping logic
│   │   ├── categoryPriority.ts      # Category criticality weight table
│   │   └── restockPlanner.ts        # Final restock ranking and ordering
│   │
│   ├── hooks/
│   │   ├── useAppState.ts           # Global state accessor + dispatch
│   │   ├── useForecasts.ts          # Computed forecast map (memoized)
│   │   ├── useInventoryActions.ts   # Add / edit / archive / delete item actions
│   │   ├── useLocalStorage.ts       # Lightweight LocalStorage R/W
│   │   ├── useIndexedDB.ts          # IndexedDB CRUD operations
│   │   ├── useToolState.ts          # Tool-specific local state (forms, modals)
│   │   ├── useMonetization.ts       # Feature flag checks + unlock state
│   │   ├── useCategoryFilters.ts    # Active category + urgency filter state
│   │   └── useShoppingMode.ts       # Shopping mode toggle + completed items
│   │
│   ├── state/
│   │   ├── appStore.ts              # Zustand global store
│   │   ├── reducers.ts              # Pure state transition functions
│   │   ├── actions.ts               # Typed action creators
│   │   └── selectors.ts             # Memoized derived state selectors
│   │
│   ├── utils/
│   │   ├── formatters.ts            # Date/label/unit formatting helpers
│   │   ├── dateUtils.ts             # Day calculation and date arithmetic
│   │   ├── scoring.ts               # Urgency score math primitives
│   │   ├── id.ts                    # UUID generation via crypto.randomUUID()
│   │   └── constants.ts             # App-wide constants, default thresholds
│   │
│   ├── types/
│   │   ├── inventory.ts             # InventoryItem, ForecastResult types
│   │   ├── forecasts.ts             # ForecastMap, UrgencyLabel types
│   │   ├── storage.ts               # HouseholdProfile, UnlockState types
│   │   ├── ui.ts                    # Panel state, filter, view mode types
│   │   └── monetization.ts          # EntitlementFlags, PlanType types
│   │
│   └── styles/
│       ├── globals.css              # Base reset + body defaults
│       ├── tokens.css               # Design tokens: color, spacing, radius
│       ├── layout.css               # Grid, flexbox, panel structure
│       └── components.css           # Component-level override rules
│
├── tests/
│   ├── systems/
│   │   ├── CoreEngine.test.ts
│   │   ├── InputHandler.test.ts
│   │   ├── ValidationSystem.test.ts
│   │   ├── OutputProcessor.test.ts
│   │   └── engines/
│   │       ├── depletionEngine.test.ts
│   │       ├── urgencyScorer.test.ts
│   │       └── bundleHeuristics.test.ts
│   └── utils/
│       ├── formatters.test.ts
│       ├── dateUtils.test.ts
│       └── scoring.test.ts
│
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.ts
├── vitest.config.ts
├── package.json
├── .eslintrc.cjs
├── .prettierrc
├── LICENSE
└── README.md
```

<br />

### Boundary Rules

| Directory | Rule |
|-----------|------|
| `components/` | Renders UI only. No forecasting logic. No direct storage calls. |
| `systems/` | Pure logic. Zero React imports. Same input = same output. Always. |
| `hooks/` | Connect UI to systems. No business logic inside hooks. |
| `state/` | State machinery only. No calculation rules. |
| `utils/` | Pure helper functions. No side effects. |
| `types/` | TypeScript contracts only. |
| `styles/` | Visual language only. No logic. |

<br />

---

<br />

## ⚙️ System Modules

<br />

ShelfSignal's core logic lives in six purpose-built, framework-free modules. Each module is independently testable, has a single clear responsibility, and contains zero UI dependencies.

<br />

### 1. `CoreEngine.ts` — The Pipeline Orchestrator

```
Role: Receives normalized item input. Runs the full deterministic pipeline.
      Returns a single, complete ForecastResult object for every item.

Flow:
  normalizedItem
    → depletionEngine.calculate()
    → urgencyScorer.score()
    → bundleHeuristics.group()
    → restockPlanner.rank()
    → OutputProcessor.shape()
    → ForecastResult

Output shape:
  {
    daysRemaining,
    estimatedDepletionDate,
    urgencyScore,
    urgencyLabel,
    restockNeeded,
    restockPriority,
    bundleGroup,
    shoppingBucket,
    warningFlags
  }

Rule: Same InventoryItem input always produces same ForecastResult output.
```

<br />

### 2. `InputHandler.ts` — Normalization Engine

```
Role: Converts raw user input into clean, typed, engine-ready records.
      Must be pure. Must be side-effect-free.

Transformations:
  trimText()          →  remove leading/trailing whitespace from name/notes
  coerceNumber()      →  parse quantity and usage rate to float
  clampRange()        →  prevent negative quantities, zero usage rates
  applyDefaults()     →  fill in reorderThreshold, criticality, shelfLifeType
  normalizeUnit()     →  standardize unit labels across input variants
  rejectMalformed()   →  throw on missing name, invalid category, null values

Rule: Output is always a fully valid InventoryItem or a typed error.
```

<br />

### 3. `OutputProcessor.ts` — UI Shape Builder

```
Role: Transforms raw ForecastResult into display-ready UI structures.

Responsibilities:
  → Format estimatedDepletionDate as human-readable string ("in 8 days", "tomorrow")
  → Generate urgency label text and color class
  → Shape InventoryCard props for the board
  → Build bundle chip data for shopping grouping display
  → Prepare category summary counts for the sidebar
  → Generate shopping bucket labels ("Buy Now", "This Week", "Later")
  → Format restock summary for the priority rail
```

<br />

### 4. `StorageManager.ts` — Persistence Abstraction

```
Role: Owns all data persistence. The UI and systems never know storage details.

LocalStorage (fast, synchronous, small):
  → theme                    (light / dark)
  → onboardingComplete       (boolean)
  → activeHouseholdProfileId (string)
  → premiumUnlockFlag        (boolean)
  → lastOpenCategory         (string)
  → appVersionMarker         (for migration detection)

IndexedDB (async, structured, scalable):
  → inventory items          (primary store)
  → usage history            (depletion event log)
  → forecast snapshots       (weekly state captures)
  → household profiles       (named household configs)
  → item archives            (soft-deleted items)
  → shopping templates       (saved restock lists)
  → custom categories        (user-defined category records)
  → migration metadata       (schema version tracking)

API Surface:
  StorageManager.saveItem(item)
  StorageManager.updateItem(id, changes)
  StorageManager.archiveItem(id)
  StorageManager.deleteItem(id)
  StorageManager.restoreItem(id)
  StorageManager.getAll(filters)
  StorageManager.getProfile(id)
  StorageManager.saveSnapshot()
  StorageManager.getUnlockState()
  StorageManager.setUnlockState(state)
  StorageManager.migrateSchema(version)
```

<br />

### 5. `MonetizationManager.ts` — Local Feature Gating

```
Role: Controls feature access based on local unlock state. No server required.

Feature flags exposed as booleans:
  canAddUnlimitedItems        →  false on free (40 item cap), true on pro
  canUseMultipleProfiles      →  false on free (1 profile), true on pro
  canUseCustomCategories      →  false on free, true on pro
  canExportShoppingSheet      →  false on free, true on pro
  canViewHistoryDepth         →  false on free (7 days), true on pro (unlimited)
  canUseAdvancedBundlePresets →  false on free, true on pro
  canAccessBulkAdjust         →  false on free, true on pro
  itemCount                   →  current item count vs. free tier limit
  profileCount                →  current profile count vs. free limit

Unlock Flow:
  1. User purchases via external checkout (Gumroad, Lemon Squeezy, etc.)
  2. Receives a local license code
  3. Enters code in Settings → Unlock Pro
  4. MonetizationManager validates code deterministically (no server)
  5. UnlockState written to LocalStorage
  6. All feature flags update immediately
  7. UI reflects Pro state without page reload
```

<br />

### 6. `ValidationSystem.ts` — Data Integrity Guard

```
Role: Performs integrity and safety checks before storage and computation.

Hard validation (blocking):
  ✗  item name missing or empty
  ✗  quantityOnHand is negative
  ✗  usageRate is zero or negative
  ✗  reorderThreshold is out of safe range
  ✗  householdSize is not a positive integer
  ✗  categoryId does not exist in known categories
  ✗  unit not in allowed enum

Soft validation (warnings, non-blocking):
  ⚠  usage rate seems unusually high for category
  ⚠  quantity seems inconsistent with unit type
  ⚠  no reorder threshold set — using category default
  ⚠  duplicate item name detected in same category

Data integrity protection:
  → Schema versioning with migration functions
  → Soft delete before hard delete (archive first)
  → Snapshot validation on import
  → Graceful recovery: isolate bad record, preserve the rest

Recovery strategy:
  IF a record fails validation
    → Isolate it from active board
    → Show non-blocking warning in UI
    → Allow user correction without data loss
    → Log to console for debugging
```

<br />

---

<br />

## 🔬 Deterministic Engine

<br />

This is the mathematical core of ShelfSignal. Every calculation is transparent, reproducible, and explained here exactly as it runs in the code.

<br />

### Full Depletion Formula

```typescript
// effectiveUsageRate combines all modifiers into a single daily rate
const effectiveUsageRate =
  baseUsageRate
  * householdMultiplier(householdSize)
  * shelfLifeModifier(shelfLifeType)
  * presetModifier(presetId);

// daysRemaining is always simple division
const daysRemaining = quantityOnHand / effectiveUsageRate;

// depletionDate is today plus daysRemaining
const estimatedDepletionDate = addDays(today(), daysRemaining);
```

<br />

### Household Multiplier Table

```typescript
function householdMultiplier(size: number): number {
  if (size <= 1)  return 1.0;   // Baseline — single person
  if (size <= 3)  return 1.6;   // Moderate increase — small family
  if (size <= 5)  return 2.4;   // Stronger consumption — larger family
  return 3.2;                   // High usage — large household
}
```

<br />

### Shelf-Life Modifier Table

```typescript
function shelfLifeModifier(type: ShelfLifeType): number {
  switch (type) {
    case 'perishable':      return 1.3;  // Pull urgency forward
    case 'semi-perishable': return 1.0;  // Standard calculation
    case 'durable':         return 0.8;  // Slight urgency delay
  }
}
```

<br />

### Urgency Score Formula

```typescript
// urgencyScore is a weighted combination of five factors
// Final score is clamped to 0–100 and rounded to integer

function urgencyScore(item: InventoryItem, forecast: ForecastResult): number {
  const timeScore = Math.max(0, 100 - (forecast.daysRemaining / item.reorderThreshold) * 50);
  const criticalityBoost = criticalityWeight[item.criticality];  // 0 | 10 | 25 | 35
  const thresholdDelta = forecast.daysRemaining <= item.reorderThreshold ? 30 : 0;
  const shelfBoost = item.shelfLifeType === 'perishable' ? 10 : 0;
  const bundleRelevance = isBundleMember(item.id) ? 5 : 0;

  return Math.min(100, Math.round(
    timeScore + criticalityBoost + thresholdDelta + shelfBoost + bundleRelevance
  ));
}

// Criticality weights
const criticalityWeight = {
  low:       0,
  normal:   10,
  high:     25,
  essential: 35,
};
```

<br />

### Urgency Score Bands

```
Score  Label      Meaning
──────────────────────────────────────────────────────────────
80–100  Critical  Must restock now. On active board. Bundle grouped.
60– 79  High      Buy this week. Surfaces in restock rail top 5.
30– 59  Medium    Monitor. Visible on board. Not in buy-now list.
 0– 29  Low       Not urgent. Visible but deprioritized.
──────────────────────────────────────────────────────────────
```

<br />

### Bundle Assignment Logic

```typescript
// Items are assigned to bundle groups based on three criteria

function assignBundle(item: InventoryItem): string | null {
  // 1. Direct category bundle match
  const categoryBundle = categoryBundleMap[item.categoryId];
  if (categoryBundle) return categoryBundle;

  // 2. Co-purchase pair match
  const pairMatch = coPurchasePairs.find(pair => pair.includes(item.name.toLowerCase()));
  if (pairMatch) return pairBundleId(pairMatch);

  // 3. Shared urgency tier with nearby items
  const urgencyPeers = getItemsInSameBucket(item.shoppingBucket);
  if (urgencyPeers.length > 1) return urgencyPeers[0].bundleGroup;

  return null;
}

// Built-in co-purchase pairs
const coPurchasePairs = [
  ['toothpaste', 'floss', 'mouthwash'],
  ['shampoo', 'conditioner', 'body wash'],
  ['rice', 'pasta', 'oats', 'flour'],
  ['toilet paper', 'paper towels', 'tissues'],
  ['dish soap', 'sponges', 'surface spray'],
  ['laundry detergent', 'fabric softener', 'dryer sheets'],
  ['pet food', 'pet treats', 'litter'],
  ['coffee', 'filters', 'creamer'],
  ['soap', 'hand sanitizer', 'lotion'],
];
```

<br />

---

<br />

## 📐 Data Model

<br />

All TypeScript types are small, explicit, and easy to reason about. The model is stable by design — expanding it should never require migrating the core.

<br />

```typescript
// ─────────────────────────────────────────────────────────
// Inventory item record (persisted to IndexedDB)
// ─────────────────────────────────────────────────────────

type InventoryItem = {
  id: string;                       // crypto.randomUUID()
  name: string;
  categoryId: string;
  quantityOnHand: number;
  unit: 'count' | 'oz' | 'g' | 'ml' | 'lb' | 'pack' | 'other';
  usageRate: number;                // Per day, baseline single person
  householdSize: number;
  reorderThreshold: number;         // Days remaining at which to flag restock
  criticality: 'low' | 'normal' | 'high' | 'essential';
  shelfLifeType: 'durable' | 'semi-perishable' | 'perishable';
  presetId?: string;
  notes?: string;
  archived: boolean;
  createdAt: number;                // Unix timestamp
  updatedAt: number;
};


// ─────────────────────────────────────────────────────────
// Forecast result (derived — never stored, always computed)
// ─────────────────────────────────────────────────────────

type ForecastResult = {
  itemId: string;
  daysRemaining: number;
  estimatedDepletionDate: string;   // ISO date string
  urgencyScore: number;             // 0–100
  urgencyLabel: 'low' | 'medium' | 'high' | 'critical';
  restockNeeded: boolean;
  restockPriority: number;          // Rank on active board (1 = most urgent)
  bundleGroup?: string;
  shoppingBucket: 'buy-now' | 'this-week' | 'monitor' | 'later';
  warningFlags: string[];
};


// ─────────────────────────────────────────────────────────
// Household profile (persisted to IndexedDB)
// ─────────────────────────────────────────────────────────

type HouseholdProfile = {
  id: string;
  name: string;
  householdSize: number;
  defaultCriticalCategories: string[];
  defaultThresholds: Record<string, number>;   // categoryId → days
  notes?: string;
  createdAt: number;
  updatedAt: number;
};


// ─────────────────────────────────────────────────────────
// Usage preset (allows quick-fill for common item patterns)
// ─────────────────────────────────────────────────────────

type UsagePreset = {
  id: string;
  name: string;                    // "Heavy use", "Normal", "Light"
  multiplier: number;              // Applied to base usage rate
  description: string;
};


// ─────────────────────────────────────────────────────────
// Shopping template (saved restock lists, Pro feature)
// ─────────────────────────────────────────────────────────

type ShoppingTemplate = {
  id: string;
  name: string;
  categoryIds: string[];
  itemIds: string[];
  createdAt: number;
  updatedAt: number;
};


// ─────────────────────────────────────────────────────────
// Pro unlock state (persisted to LocalStorage)
// ─────────────────────────────────────────────────────────

type UnlockState = {
  unlocked: boolean;
  plan: 'free' | 'pro';
  activatedAt?: number;
  licenseCode?: string;
};


// ─────────────────────────────────────────────────────────
// Global app state (React / Zustand store)
// ─────────────────────────────────────────────────────────

type AppState = {
  activeProfileId: string;
  inventoryItems: Record<string, InventoryItem>;   // keyed by id
  forecastMap: Record<string, ForecastResult>;     // keyed by itemId
  selectedCategoryId: string | null;
  searchQuery: string;
  urgencyFilter: UrgencyLabel | null;
  shoppingModeActive: boolean;
  completedItemIds: string[];                       // checked off in shopping mode
  premiumState: UnlockState;
  appVersion: string;
};


// ─────────────────────────────────────────────────────────
// IndexedDB store indexes
// ─────────────────────────────────────────────────────────

// inventory-items store:
//   Primary index:   id
//   Secondary:       categoryId    (category filtering)
//                    archived      (active vs archived split)
//                    updatedAt     (recent activity sort)
//                    criticality   (urgency board sort)
//
// history-events store:
//   Primary index:   id
//   Secondary:       itemId        (per-item history lookup)
//                    createdAt     (timeline sort)
//
// household-profiles store:
//   Primary index:   id
```

<br />

---

<br />

## 🔁 Retention & Habit Loop

<br />

ShelfSignal is designed to become part of a recurring weekly ritual — the thing you open every Sunday before you finalize your grocery list. It gets more valuable the more you use it, because your household data accumulates locally and forecasts improve as usage rates get refined.

<br />

### Why Users Come Back

Household consumption never stops. Every week, items get lower. Every week, there is something to restock. Every week, the app has something useful to show.

```
Weekly Household Ritual:
──────────────────────────────────────────────────────────────────
  Sunday morning   →  Open ShelfSignal, review the urgency board
  Before shopping  →  Check the restock priority list + bundles
  During shopping  →  Use shopping mode to check items off
  After shopping   →  Update quantities — reset the forecast
  During the week  →  Adjust quantities as items are used
  The following Sunday →  Repeat with a more accurate baseline
──────────────────────────────────────────────────────────────────
```

<br />

### What Accumulates Over Time

The product becomes more valuable as your data grows:

| Over Time | What You Gain |
|-----------|---------------|
| Day 1 | First items tracked. First depletion dates calculated. |
| Week 1 | Urgency board actively ranked. Shopping list ready before store trip. |
| 1 month | Usage rates refined. Forecasts more accurate. Patterns visible. |
| 3 months | Seasonal shifts detectable. Thresholds optimized. Bundles trusted. |
| 6 months | A complete household inventory history. Zero surprises on restocking. |
| 1 year | ShelfSignal knows your household better than your memory does. |

<br />

### The Improvement Loop

```
User adds item with rough usage rate
         ↓
Engine produces first forecast
         ↓
User notices estimate is off (used it faster)
         ↓
User adjusts quantity and usage rate
         ↓
Forecast recalculates — more accurate now
         ↓
Over weeks, usage rates converge to real patterns
         ↓
Depletion dates become reliable
         ↓
User trusts the board
         ↓
User shops from it every week
```

<br />

### Habit Anchor Points

ShelfSignal aligns with existing household rhythms:

- 🛒 **Weekly grocery run** — restock rail builds the list before you leave
- 📦 **Monthly bulk run** — multi-week forecast shows what to stock up on
- 🐾 **Pet supply cycle** — pet food and litter depletion tracked by household
- 💊 **Medicine cabinet check** — health category with criticality set to essential
- 🧹 **Cleaning supply restock** — quarterly categories flagged when running low
- 🎒 **School season prep** — seasonal checklist mode (roadmap feature)

<br />

---

<br />

## 🔄 Weekly Reset Workflow

<br />

The most powerful retention mechanism in ShelfSignal is a consistent weekly routine. Here is the full Sunday reset flow.

<br />

```
SUNDAY RESET — The ShelfSignal Weekly Ritual
───────────────────────────────────────────────────────────────────────

STEP 1 — Open the dashboard (30 seconds)
  → Inventory board loads instantly
  → Urgency badges already ranked from last week
  → "Top 5 items running low" surfaced in the restock rail

STEP 2 — Review what changed (2 minutes)
  → Scan depletion bars — which ones dropped significantly?
  → Check red and orange items — anything reach critical?
  → Note which categories need attention this week

STEP 3 — Update quantities from the week's use (3 minutes)
  → Tap [−] on items that were used since last update
  → Use bulk adjust for categories you restocked mid-week
  → Mark any items that were finished and restocked
  → Engine recalculates instantly on every change

STEP 4 — Review the restock priority list (1 minute)
  → Check the "Buy Now" section — anything must-have this trip?
  → Scan "This Week" section — what should go on the list?
  → Note bundle groupings — what should be bought together?

STEP 5 — Generate the shopping list (1 minute)
  → Toggle shopping mode
  → Bundle chips organize items by store section
  → Copy the list or take it to the store directly in the app

STEP 6 — Shop and check off (in store)
  → Open ShelfSignal in shopping mode
  → Check off items as they go in the cart
  → App suppresses checked items for a clean view

STEP 7 — Post-shop quantity update (2 minutes)
  → Update quantities for everything purchased
  → Tap [+] for each restocked item
  → Forecasts reset automatically
  → Board reprioritizes for next week

STEP 8 — Close the app (done)
  → All data saved locally
  → Forecasts ready for next week
  → Total time: ~10 minutes

───────────────────────────────────────────────────────────────────────
Weekly time investment:  ~10 minutes
Weekly value returned:   No surprises. No duplicate buys. No wasted trips.
```

<br />

---

<br />

## 🧩 Tech Stack

<br />

ShelfSignal uses a deliberately minimal stack. Every dependency earns its place. Nothing is added speculatively.

<br />

```
┌──────────────────────────────────────────────────────────────────────┐
│  FRAMEWORK                                                           │
│  React 18 + TypeScript 5                                             │
│  → Declarative UI, strict typing, zero business logic in JSX         │
├──────────────────────────────────────────────────────────────────────┤
│  BUILD TOOL                                                          │
│  Vite 5                                                              │
│  → Sub-second HMR, optimized static output, minimal config           │
├──────────────────────────────────────────────────────────────────────┤
│  STATE MANAGEMENT                                                    │
│  Zustand                                                             │
│  → Lightweight global store, slice-based, no boilerplate             │
├──────────────────────────────────────────────────────────────────────┤
│  PERSISTENCE                                                         │
│  LocalStorage + IndexedDB (browser-native, zero dependencies)        │
│  → No sync issues, fully offline, no third-party storage layer       │
├──────────────────────────────────────────────────────────────────────┤
│  STYLING                                                             │
│  Tailwind CSS + CSS custom properties                                │
│  → Token-based theming, no runtime CSS-in-JS, light/dark support     │
├──────────────────────────────────────────────────────────────────────┤
│  TESTING                                                             │
│  Vitest + Testing Library                                            │
│  → Fast unit tests for deterministic engine functions                │
│  → Component interaction tests for key UI flows                      │
├──────────────────────────────────────────────────────────────────────┤
│  DEPLOYMENT                                                          │
│  Static export — any CDN or static host                              │
│  → Vercel / Cloudflare Pages / GitHub Pages                │
└──────────────────────────────────────────────────────────────────────┘
```

<br />

### What ShelfSignal Intentionally Excludes

| Excluded | Why |
|----------|-----|
| Backend / server | Zero infrastructure cost. No auth. No database bills. No downtime. |
| AI / LLM | Deterministic rules are more trustworthy for household forecasting. |
| External APIs | Fully offline. Works on a plane, in a cabin, anywhere. |
| User accounts | No login friction. No data leaves the device. Privacy by default. |
| Real-time sync | No conflict resolution complexity. Your data is yours. |
| Push notifications | No permission requests. The app surfaces what matters when you open it. |
| Analytics on users | No tracking of how you use the app. |
| Heavy UI component libraries | Fast bundle. No component library bloat. |

<br />

---

<br />

## 🧪 Testing Strategy

<br />

Every deterministic system module has unit test coverage. The core engine is the most important surface to test — because it drives every UI output.

<br />

### What to Test

```bash
# Run the full test suite
npm run test

# Test a specific system module
npm run test -- CoreEngine
npm run test -- depletionEngine
npm run test -- urgencyScorer
npm run test -- bundleHeuristics
npm run test -- InputHandler
npm run test -- ValidationSystem
```

<br />

### Example Test — Depletion Calculation

```typescript
import { describe, it, expect } from 'vitest';
import { calculateDepletion } from '../systems/engines/depletionEngine';

describe('depletionEngine.calculateDepletion', () => {
  it('should calculate correct days remaining for single person', () => {
    const result = calculateDepletion({
      quantityOnHand: 10,
      usageRate: 1,
      householdSize: 1,
      shelfLifeType: 'durable',
      presetId: undefined,
    });
    expect(result.daysRemaining).toBeCloseTo(12.5); // 10 / (1 × 1.0 × 0.8)
  });

  it('should scale correctly for larger household', () => {
    const single = calculateDepletion({ quantityOnHand: 10, usageRate: 1, householdSize: 1, shelfLifeType: 'durable' });
    const family = calculateDepletion({ quantityOnHand: 10, usageRate: 1, householdSize: 4, shelfLifeType: 'durable' });
    expect(family.daysRemaining).toBeLessThan(single.daysRemaining);
  });

  it('should produce same output for same input — determinism guarantee', () => {
    const input = { quantityOnHand: 5, usageRate: 0.5, householdSize: 2, shelfLifeType: 'semi-perishable' as const };
    expect(calculateDepletion(input)).toEqual(calculateDepletion(input));
  });

  it('should return daysRemaining of 0 when quantity is 0', () => {
    const result = calculateDepletion({ quantityOnHand: 0, usageRate: 1, householdSize: 1, shelfLifeType: 'durable' });
    expect(result.daysRemaining).toBe(0);
    expect(result.restockNeeded).toBe(true);
  });
});
```

<br />

### Example Test — Urgency Scoring

```typescript
import { describe, it, expect } from 'vitest';
import { score } from '../systems/engines/urgencyScorer';

describe('urgencyScorer.score', () => {
  it('should return critical score for essential item past threshold', () => {
    const result = score({
      daysRemaining: 1,
      reorderThreshold: 3,
      criticality: 'essential',
      shelfLifeType: 'durable',
      isBundleMember: true,
    });
    expect(result.urgencyScore).toBeGreaterThanOrEqual(80);
    expect(result.urgencyLabel).toBe('critical');
  });

  it('should return low score for item with many days remaining', () => {
    const result = score({
      daysRemaining: 45,
      reorderThreshold: 5,
      criticality: 'low',
      shelfLifeType: 'durable',
      isBundleMember: false,
    });
    expect(result.urgencyScore).toBeLessThan(30);
    expect(result.urgencyLabel).toBe('low');
  });

  it('should rank essential items higher than normal items at same depletion rate', () => {
    const essential = score({ daysRemaining: 5, reorderThreshold: 7, criticality: 'essential', shelfLifeType: 'durable', isBundleMember: false });
    const normal = score({ daysRemaining: 5, reorderThreshold: 7, criticality: 'normal', shelfLifeType: 'durable', isBundleMember: false });
    expect(essential.urgencyScore).toBeGreaterThan(normal.urgencyScore);
  });
});
```

<br />

### Example Test — Input Handler

```typescript
import { describe, it, expect } from 'vitest';
import { normalize } from '../systems/InputHandler';

describe('InputHandler.normalize', () => {
  it('should trim whitespace from item name', () => {
    const result = normalize({ name: '  Toilet Paper  ', quantityOnHand: 3, usageRate: 0.5 });
    expect(result.name).toBe('Toilet Paper');
  });

  it('should apply default criticality when missing', () => {
    const result = normalize({ name: 'Soap', quantityOnHand: 1, usageRate: 0.1 });
    expect(result.criticality).toBe('normal');
  });

  it('should clamp negative quantities to zero', () => {
    const result = normalize({ name: 'Coffee', quantityOnHand: -5, usageRate: 0.2 });
    expect(result.quantityOnHand).toBe(0);
  });

  it('should throw on missing item name', () => {
    expect(() => normalize({ name: '', quantityOnHand: 2, usageRate: 0.5 }))
      .toThrow('Item name is required');
  });
});
```

<br />

---

<br />

## 🗺️ Roadmap

<br />

ShelfSignal ships lean. Every expansion stays within the zero-infrastructure constraint — local, deterministic, fast, and solo-maintainable.

<br />

### ✅ v1.0 — MVP (Current)

- [x] Add / edit / archive / delete inventory items
- [x] Category tagging with built-in and custom categories
- [x] Quantity tracking with inline +/− steppers
- [x] Usage rate input with household size multiplier
- [x] Depletion date calculation (deterministic engine)
- [x] Urgency scoring (0–100 with four bands)
- [x] Restock priority board — ranked by urgency
- [x] Shopping grouping assistant — bundles by co-purchase pattern
- [x] Shopping mode — collapsed check-off view
- [x] Household profile — size, default thresholds, critical categories
- [x] Local persistence — LocalStorage + IndexedDB
- [x] History panel — recent changes and past states
- [x] Pro unlock gate (local, no backend)
- [ ] Light / dark mode

<br />

### 🔜 v1.1 — Weekly Workflow Layer

- [ ] **Weekly reset flow** — guided Sunday ritual with one-tap batch update
- [ ] **Top 5 rundown card** — "what needs attention this week" on open
- [ ] **Restock in one tap** — mark a category as restocked and reset all quantities
- [ ] **Export shopping sheet** — clean printable / copyable restock list (Pro)
- [ ] **Compact view mode** — denser inventory board for larger households
- [ ] **Category completion indicators** — visual "all stocked" state per category
- [ ] **Bulk quantity editor** — adjust multiple items at once after a shopping trip (Pro)

<br />

### 🔮 v1.2 — Depth & Personalization

- [ ] **Historical usage charts** — per-item consumption over time (Pro)
- [ ] **Usage rate refinement assistant** — compare actual vs estimated depletion
- [ ] **Advanced bundle presets** — custom user-defined co-purchase groups (Pro)
- [ ] **Category-level summaries** — "Kitchen: 2 critical, 4 high" at a glance
- [ ] **Archived item manager** — full recovery panel for deleted items (Pro)
- [ ] **Item notes** — per-item context field for brands, variants, buy location
- [ ] **Duplicate detection** — warns when adding an item that already exists

<br />

### 🛸 v2.0 — Household Intelligence Layer

- [ ] **Meal-linked pantry depletion** — attach recipes to staple items for smarter forecasting
- [ ] **Subscription cycle tracker** — track recurring replacement cycles for filters, supplements, pet supplies
- [ ] **Seasonal household checklists** — winter prep / school season / holiday / travel
- [ ] **Emergency stock planning** — "minimum backup stock" mode for essentials
- [ ] **Printable weekly reset sheets** — PDF export of the full household reset routine (Pro)
- [ ] **Smart household templates** — single person / family / pet household / meal prep presets
- [ ] **Category trend viewer** — which categories are consuming faster than expected?
- [ ] **Calendar-linked restock schedule** — see upcoming run-out dates on a weekly calendar view

<br />

---

<br />

## 💎 Pro Tier

<br />

ShelfSignal free is genuinely useful. The Pro unlock exists for households that outgrow the free limits and want full depth — one purchase, lifetime access, no subscription.

<br />

### Free Tier — Genuinely Useful

| Feature | Free |
|---------|------|
| Inventory tracking | ✅ Up to 40 items |
| Household profiles | ✅ 1 profile |
| Depletion forecasting | ✅ Full engine |
| Urgency board | ✅ Full |
| Shopping grouping | ✅ Basic bundles |
| Shopping mode | ✅ |
| Local save | ✅ |
| History | ✅ Last 7 days |
| Light / dark mode | ✅ |
| Category filters | ✅ Built-in categories |

<br />

### Pro Tier — One-Time Unlock

| Feature | Pro |
|---------|-----|
| Inventory tracking | ✅ Unlimited items |
| Household profiles | ✅ Unlimited profiles |
| Custom categories | ✅ |
| Advanced forecasting rules | ✅ |
| Saved shopping templates | ✅ |
| Export / print shopping sheets | ✅ |
| Advanced bundle presets | ✅ |
| Historical usage charts | ✅ |
| Category-level summaries | ✅ |
| Bulk quantity editor | ✅ |
| Archived item manager | ✅ |
| History depth | ✅ Unlimited |
| Weekly reset export | ✅ |
| Priority support | ✅ |

<br />

### How the Unlock Works

```
1. Purchase via the upgrade button inside the app
2. Receive a local license code (email delivery)
3. Open Settings → Unlock Pro
4. Enter the license code
5. ShelfSignal validates deterministically — no server call
6. Pro features unlock immediately
7. Unlock state persists locally across sessions
```

No subscriptions. No servers. No accounts. One purchase. Lifetime access.

<br />

### Upgrade Prompt (In-App)

```
┌───────────────────────────────────────────────────────┐
│              🔐 UNLOCK SHELFSIGNAL PRO                │
├───────────────────────────────────────────────────────┤
│                                                       │
│  ✅  Unlimited items                                  │
│  ✅  Multiple household profiles                      │
│  ✅  Custom categories                                │
│  ✅  Export shopping sheets                           │
│  ✅  Advanced bundle presets                          │
│  ✅  Historical usage charts                          │
│  ✅  Unlimited item history                           │
│  ✅  Bulk quantity editor                             │
│  ✅  Weekly reset export                              │
│                                                       │
│  One-time purchase. No subscription.                  │
│  Works offline. No account required.                  │
│                                                       │
│  [ Unlock Pro — $14 ]                                 │
│                                                       │
│  Already purchased?  [ Enter Code ]                   │
└───────────────────────────────────────────────────────┘
```

<br />

---

<br />

## 🔬 Common Use Cases

<br />

### Use Case 1 — The Sunday Grocery Planner

```
Situation: You do a weekly grocery run every Sunday. You always forget something.
           Last week you came home with two bottles of olive oil you already had.

With ShelfSignal:
  → Saturday night — open ShelfSignal
  → Urgency board shows: toilet paper (🔴 3 days), coffee (🟠 8 days),
    dish soap (🟠 11 days)
  → Shopping mode generates the list pre-sorted
  → Bundle chips group kitchen, bath, and cleaning items
  → Sunday morning — shop with confidence
  → No duplicates. No missed essentials.
```

<br />

### Use Case 2 — Parent Managing a 4-Person Household

```
Situation: You track groceries, toiletries, cleaning supplies, snacks,
           medications, and school supplies. Keeping it in your head is exhausting.

With ShelfSignal:
  → Set household size to 4 in the profile
  → Household multiplier applies automatically to all forecasts
  → Toilet paper depletes 2.4× faster than a single person baseline
  → Toothpaste, soap, shampoo for four people — tracked automatically
  → Critical items always surface first
  → Weekly reset takes 10 minutes instead of constant mental tracking
```

<br />

### Use Case 3 — ADHD Household with Working Memory Challenges

```
Situation: Keeping track of 30+ household items in working memory is not possible.
           Running out of things is a constant source of stress and disruption.

With ShelfSignal:
  → Open the dashboard — urgency board tells you exactly what's low
  → No mental tracking required — the system holds the state
  → Shopping mode gives a clear, distraction-free buying view
  → Weekly ritual replaces constant mental monitoring
  → The app is the external system for household inventory
  → Stress from "did we run out of X?" is replaced with instant clarity
```

<br />

### Use Case 4 — Budget-Conscious Household Preventing Duplicate Buys

```
Situation: Your last three grocery runs included items you already had in storage.
           You've spent $80 on duplicate purchases in the last two months.

With ShelfSignal:
  → Before any store trip, check inventory board
  → Quantity on hand is always visible — no need to check storage
  → Low urgency items are visually deprioritized — don't buy what you don't need
  → Restock priority is ranked — only spend money on what's actually running low
  → Duplicate buying stops because the board replaces guessing
```

<br />

### Use Case 5 — Meal Prep Household Tracking Pantry Staples

```
Situation: You meal prep every Sunday. Your pantry staples are the foundation.
           Running low on rice, lentils, or olive oil disrupts the whole plan.

With ShelfSignal:
  → All pantry staples tracked with accurate usage rates
  → "Pantry Staples" bundle groups rice + pasta + oats + flour + oil
  → Depletion forecasts show exactly when each staple runs out
  → Restock rail surfaces pantry items before the next prep day
  → Shopping mode bundles pantry items for efficient store navigation
  → Meal prep never gets blindsided by an empty pantry shelf
```

<br />

---

<br />

## ❌ What ShelfSignal Is Not

<br />

ShelfSignal has a clear scope. Understanding what it is not helps set the right expectations.

<br />

| It Is Not | Why |
|-----------|-----|
| A warehouse management system | Built for households, not businesses or logistics |
| A recipe app | Recipes are a roadmap feature, not the core |
| A barcode scanner | No camera access or external product databases |
| A cloud-synced multi-device app | Local-first by design — your data stays with you |
| An AI-powered smart assistant | Deterministic rules are more reliable than probabilistic guessing |
| A meal planning tool | Meal planning is adjacent, not the core problem |
| A grocery delivery integration | No external service connections |
| A budgeting app | Budget tracking is a side effect, not the primary system |
| A shared household app | Single-device, single-user — multi-user is out of scope for MVP |
| A subscription tracker | Subscription cycle tracking is on the roadmap, not in v1 |

<br />

ShelfSignal does one thing: **it tells you when your household items will run out, and what to buy first.** That focus is what makes it fast, trustworthy, and worth returning to every week.

<br />

---

<br />

## 🌐 Why Local-Only Matters

<br />

Most household utility apps die because of their backend. They require accounts, databases, sync logic, and maintenance — and when the service shuts down, your data disappears. ShelfSignal is built on a different philosophy.

<br />

### The Zero-Backend Advantage

```
Traditional household app:
  → Create account
  → Verify email
  → Set up cloud sync
  → Hope the service stays running
  → Lose your data if the company pivots

ShelfSignal:
  → Open the URL
  → Add an item
  → See a depletion forecast
  → Data lives in your browser
  → Works offline, on a plane, in a cabin
  → No account. No sync. No dependency.
```

<br />

### Privacy By Architecture

ShelfSignal does not collect household data, consumption patterns, or shopping behaviors. It can't — there is no server to send it to. Your household inventory is private because the architecture makes it private, not because of a privacy policy.

<br />

### Reliability By Simplicity

```
No backend    → no server outages affecting your app
No sync       → no conflict resolution bugs
No accounts   → no password resets, no email verification
No cloud      → no subscription cost passed to users
No API calls  → fully functional with zero network connection
```

<br />

### The Deterministic Guarantee

Every calculation in ShelfSignal is explainable. There is no "AI reasoning" that produces different results for the same input. If you put in the same item data twice, you get the same forecast twice. That consistency is what makes the app trustworthy enough to build a weekly habit around.

```
Same input  →  Same output.  Every time.  No exceptions.
```

<br />

---

<br />

## 🤝 Contributing

<br />

ShelfSignal is a solo-maintainer project with a clear architectural contract. Contributions are welcome when they respect the separation between the UI layer and the deterministic systems layer.

<br />

### Before You Contribute

1. Read the [System Modules](#️-system-modules) section above
2. Understand the core rule: **no forecasting or scoring logic inside React components**
3. Understand the secondary rule: **same input always produces same output in `/systems/`**
4. Check open issues before starting on a feature or fix

<br />

### Contribution Workflow

```bash
# 1. Fork the repository
git clone https://github.com/YOUR_USERNAME/shelfsignal.git

# 2. Create a focused branch
git checkout -b feat/weekly-reset-flow

# 3. Install dependencies
npm install

# 4. Make your changes
#    → Logic changes go in /systems/ with tests
#    → UI changes go in /components/ without logic
#    → Hook changes go in /hooks/ as thin orchestration

# 5. Write tests for any system-level logic
#    → CoreEngine, depletionEngine, urgencyScorer, bundleHeuristics

# 6. Run the full test suite before committing
npm run test
npm run typecheck
npm run lint

# 7. Commit with a clear message
git commit -m "feat(depletionEngine): add shelf-life modifier to perishables"

# 8. Push and open a PR
git push origin feat/weekly-reset-flow
```

<br />

### What Makes a Good PR

| ✅ Good | ❌ Avoid |
|---------|---------|
| Touches one module or component | Large PRs changing multiple systems at once |
| Includes tests for `/systems/` logic | PRs skipping tests for engine functions |
| Follows existing file naming conventions | Inventing new architectural patterns without discussion |
| Improves determinism or forecast accuracy | Adding external API calls to the logic layer |
| Adds a well-scoped, documented utility | Rewriting state management without prior discussion |
| Keeps UI thin and declarative | Embedding calculation logic inside component files |

<br />

### Reporting Issues

Open an issue with:

- **Expected behavior** — what ShelfSignal should have done
- **Actual behavior** — what it did instead
- **Reproduction steps** — item data, household size, category, urgency result
- **Environment** — browser, OS, app version

<br />

### Improving the Engine

The depletion and urgency formulas live in `systems/engines/`. If you believe a formula should be adjusted, open a discussion issue first with your proposed change, example inputs and outputs, and the rationale. Engine changes affect every user's forecast.

<br />

---

<br />

## 📄 License & Author

<br />

### License

```
MIT License

Copyright (c) 2026 ®TSCREATES

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

Full license in [license](./license).

<br />

---

<br />

<div align="center">

### Built with precision by ®TSCREATES

[![Author](https://img.shields.io/badge/®TSCREATES-Household_Ops_Tools-0ea5e9?style=for-the-badge&logoColor=white)]()
[![License](https://img.shields.io/badge/License-MIT-2dd4bf?style=for-the-badge)]()
[![Zero Backend](https://img.shields.io/badge/Backend-None-22c55e?style=for-the-badge)]()
[![Local First](https://img.shields.io/badge/Storage-Local_First-f59e0b?style=for-the-badge)]()
[![Offline Ready](https://img.shields.io/badge/Offline-Ready-6366f1?style=for-the-badge)]()

<br />

```
ShelfSignal is not a shopping list.
It is a deterministic household restock intelligence system.
Every item. Every week. Every time.
```

<br />

> **If ShelfSignal saved you from one empty pantry moment, one duplicate buy,**
> **or one last-minute store run — ⭐ star the repo and share it.**

<br />

---

*ShelfSignal · Browser-only · Zero backend · Local-first · Deterministic · ®TSCREATES*

</div># shelfsignal
