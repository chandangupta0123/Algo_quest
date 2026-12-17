# Cohort Page UI Component Structure

> **Purpose:** This document provides a comprehensive breakdown of the cohort detail page (`/cohort/[slug]`) for UI/UX review. It covers component hierarchy, styling, animations, and interactions.

---

## Page Overview

**Route:** `/cohort/[slug]`
**Purpose:** Display cohort details and enable enrollment
**Tech Stack:** React, Tailwind CSS, Framer Motion

---

## 1. Header

```
┌─────────────────────────────────────────────────────────────┐
│ ← Back to Cohorts                              AlgoQuest    │
└─────────────────────────────────────────────────────────────┘
```

### Styling
- Position: `sticky top-0 z-40` - Fixed at top on scroll
- Background: `bg-surface-1` with `border-b border-border`
- Height: `h-16` (64px)
- Layout: Flexbox with `justify-between items-center`

### Animations
None (static)

### Interactions
- Back link: `hover:text-foreground transition` - Color change on hover

---

## 2. Hero Section

```
┌─────────────────────────────────────────────────────────────┐
│ [Background Image with Gradient Overlay]                    │
│                                                             │
│ ┌──────┐ ┌────────────┐ ┌──────────────┐ ┌───────────────┐ │
│ │12 wks│ │Intermediate│ │2,847+ enrolled│ │Starts Feb 1  │ │
│ └──────┘ └────────────┘ └──────────────┘ └───────────────┘ │
│                                                             │
│ AI Engineer Cohort                                          │
│                                                             │
│ Master the skills to build and deploy production-ready...   │
│                                                             │
│ ┌───────────┐  ₹35,400  ₹60,000  ┌────────┐                │
│ │ Enroll Now│                    │ 41% off │                │
│ └───────────┘                    └────────┘                │
│                                                             │
│                         ○ (scroll indicator)                │
└─────────────────────────────────────────────────────────────┘
```

### Styling
- Min height: `min-h-[500px] lg:min-h-[600px]`
- Padding top: `pt-16` (accounts for sticky header)
- Background layers (bottom to top):
  1. `cohort.image` - full cover image
  2. `bg-gradient-to-r ${cohort.color} opacity-90` - cohort brand color
  3. `bg-gradient-to-t from-black/60 via-transparent to-black/30` - depth gradient

### Metadata Badges
- Container: `flex flex-wrap gap-3 mb-6`
- Badge style: `bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium`
- Level badge color-coded:
  - Beginner: `bg-green-500/80`
  - Intermediate: `bg-yellow-500/80 text-black`
  - Advanced: `bg-red-500/80`

### Typography
- Title: `text-4xl md:text-5xl lg:text-6xl font-bold drop-shadow-lg`
- Description: `text-xl text-white/90 leading-relaxed`

### Price Display
- Current price: `text-3xl font-bold`
- Original price: `text-lg text-white/70 line-through`
- Discount badge: `bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold`

### CTA Button
- Style: `bg-white text-gray-900 hover:bg-white/90 shadow-xl shadow-black/20`
- Size: `lg`

### Scroll Indicator
- Position: `absolute bottom-8 left-1/2 -translate-x-1/2`
- Style: `w-6 h-10 border-2 border-white/50 rounded-full`
- Inner dot: `w-1.5 h-3 bg-white/70 rounded-full`

### Animations
- Content: `ScrollReveal` - fade up on viewport enter
- Scroll indicator: `animate-bounce` - continuous bounce

---

## 3. Features Section ("What's Included")

```
┌─────────────────────────────────────────────────────────────┐
│                    [What's Included]                        │
│              Everything You Need to Succeed                 │
│         Get access to comprehensive resources...            │
│                                                             │
│ ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐│
│ │ ✓ 12-week...   │ │ ✓ Live sessions │ │ ✓ Hands-on...  ││
│ └─────────────────┘ └─────────────────┘ └─────────────────┘│
│ ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐│
│ │ ✓ 1:1 mentor   │ │ ✓ Career support│ │ ✓ Certificate  ││
│ └─────────────────┘ └─────────────────┘ └─────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

### Layout
- Section: `variant="default" padding="lg"`
- Grid: `grid md:grid-cols-2 lg:grid-cols-3 gap-6`

### Header
- Badge: `variant="primary"` with text "What's Included"
- Title: `text-3xl md:text-4xl font-bold mb-4 text-foreground`
- Subtitle: `text-muted max-w-2xl mx-auto`

### Feature Card
- Container: `bg-card rounded-2xl border border-border p-6`
- Icon box: `w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl`
- Icon: `Check` in `text-primary`, size `w-6 h-6`
- Text: `text-lg text-foreground font-medium pt-2`

### Animations
- Header: `ScrollReveal`
- Cards: `StaggerContainer` + `StaggerItem`
  - Stagger delay: 0.1s between cards
  - Effect: Fade up from y=20

### Interactions
- Card hover:
  - `hover:border-primary/30`
  - `hover:shadow-lg hover:shadow-primary/5`
  - `transition-all duration-300`
- Icon hover: `group-hover:scale-110 transition-transform`

---

## 4. Curriculum Section ("What You'll Learn")

```
┌─────────────────────────────────────────────────────────────┐
│                      [Curriculum]                           │
│                   What You'll Learn                         │
│        A structured learning path designed to take...       │
│                                                             │
│         ┌─────────────────────┐                             │
│         │ Foundation          │                             │
│         │ ▶ Python for AI     │      ①                     │
│         │ ▶ Mathematics       │     ─┼─                     │
│         │ ▶ Data Processing   │      │                      │
│         └─────────────────────┘      │                      │
│                                      │                      │
│                              ┌───────┴───────────┐          │
│                      ②      │ Machine Learning   │          │
│                     ─┼─     │ ▶ Supervised       │          │
│                      │      │ ▶ Unsupervised     │          │
│                      │      └────────────────────┘          │
└─────────────────────────────────────────────────────────────┘
```

### Layout
- Section: `variant="muted" padding="lg"`
- Container: `max-w-4xl mx-auto`
- Timeline: Alternating left/right cards on desktop

### Timeline Structure
- Vertical line: `absolute left-1/2 w-0.5 bg-border` (desktop only)
- Cards alternate using: `index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"`

### Module Number Badge
- Desktop: `absolute left-1/2 -translate-x-1/2 z-10`
- Size: `w-12 h-12`
- Style: `bg-gradient-to-br ${cohort.color} rounded-full text-white font-bold text-lg shadow-lg`

### Curriculum Card
- Container: `bg-card border border-border rounded-2xl p-6`
- Title: `text-xl font-bold text-foreground mb-4`
- Topic item:
  - Icon box: `w-6 h-6 bg-primary/10 rounded-lg`
  - Icon: `Play` in `text-primary`, size `w-3 h-3`
  - Text: `text-muted`

### Animations
- Header: `ScrollReveal`
- Modules: `StaggerContainer` + `StaggerItem`

### Interactions
- Card hover: `hover:shadow-lg hover:border-primary/20 transition-all duration-300`

### Responsive
- Mobile: Stacked layout with module number inline with title
- Desktop: Timeline with alternating cards

---

## 5. Pricing Section ("Invest in Your Future")

```
┌─────────────────────────────────────────────────────────────┐
│                       [Pricing]                             │
│                  Invest in Your Future                      │
│          Choose a payment option that works best...         │
│                                                             │
│ ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐│
│ │   [Best Value]  │ │                 │ │                 ││
│ │    SAVE 50%     │ │    SAVE 25%     │ │  GROCERY BILL   ││
│ │   Pay Upfront   │ │   Monthly EMI   │ │   14-Day Trial  ││
│ │                 │ │                 │ │                 ││
│ │    ₹60,000      │ │    ₹60,000      │ │                 ││
│ │    ₹30,000      │ │ ₹15,000/month   │ │     ₹5,000      ││
│ │   + 18% GST     │ │   + 18% GST     │ │   + 18% GST     ││
│ │                 │ │                 │ │                 ││
│ │ Total: ₹35,400  │ │ First: ₹17,700  │ │ Total: ₹5,900   ││
│ │       ✓         │ │                 │ │                 ││
│ └─────────────────┘ └─────────────────┘ └─────────────────┘│
│                                                             │
│              ┌──────────────────────────┐                   │
│              │ Enroll Now - ₹35,400     │ (glow effect)     │
│              └──────────────────────────┘                   │
│                  Pay Upfront • One-time                     │
│                                                             │
│ ─────────────────────────────────────────────────────────── │
│ ✓ 7-day guarantee  ✓ Secure payment  ✓ Instant access      │
└─────────────────────────────────────────────────────────────┘
```

### Layout
- Section: `variant="default" padding="lg"`
- Grid: `grid md:grid-cols-3 gap-8 max-w-5xl mx-auto pt-4`

### PricingCard Component

#### States
- **Unselected:** `border-border`
- **Unselected hover:** `hover:border-primary/50 hover:shadow-lg`
- **Selected:** `border-primary shadow-lg shadow-primary/20 ring-2 ring-primary/20`

#### Structure
```
┌─────────────────────────────────┐
│        [Best Value]             │ ← Floating badge (upfront only)
├─────────────────────────────────┤
│           SAVE 50%              │ ← Discount badge
│          Pay Upfront            │ ← Plan name
├─────────────────────────────────┤
│           ₹60,000               │ ← Original (strikethrough)
│           ₹30,000               │ ← Current price
│          + 18% GST              │
├─────────────────────────────────┤
│ One-time payment    ₹35,400     │ ← Total box
└─────────────────────────────────┘
```

#### "Best Value" Badge
- Position: `absolute -top-3 left-1/2 -translate-x-1/2 z-10`
- Style: `bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-sm font-semibold shadow-lg`
- Icon: `Star` with `fill-current`

#### Selected Indicator
- Position: `absolute top-4 right-4`
- Style: `w-6 h-6 bg-primary rounded-full`
- Icon: `Check` in white

#### Badge Variants
- Upfront: `variant="primary"` (red/primary color)
- Monthly: `variant="warning"` (yellow)
- Trial: `variant="success"` (green)

#### Total Box
- Unselected: `bg-surface-1 rounded-xl p-4`
- Selected: `bg-primary/10 rounded-xl p-4`

### CTA Button
- Style: `glow` prop for pulsing shadow effect
- Size: `lg`
- Class: `px-12`
- Text: Dynamic based on selected plan

### Trust Badges
- Layout: `flex flex-wrap justify-center gap-8 mt-12 pt-12 border-t border-border`
- Icon: `Check` in `text-success`
- Items: 7-day guarantee, Secure payment, Instant access

### Animations
- Header: `ScrollReveal`
- Cards: `StaggerContainer` + `StaggerItem`
- Selection: `transition-all duration-300`

### Interactions
- Card click: Selects the plan
- Hover transitions on unselected cards

---

## 6. Final CTA Section

```
┌─────────────────────────────────────────────────────────────┐
│ [Gradient Background + Pattern Overlay]                     │
│                                                             │
│            Ready to Transform Your Career?                  │
│                                                             │
│    Join 2,847+ engineers who have already enrolled...       │
│                                                             │
│    ┌────────────────────────┐                               │
│    │ Enroll Now - ₹35,400   │  Starts Feb 1 • Limited seats │
│    └────────────────────────┘                               │
└─────────────────────────────────────────────────────────────┘
```

### Styling
- Background layers:
  1. `bg-gradient-to-br ${cohort.color}`
  2. SVG cross pattern at 5% opacity (`fill-opacity="0.05"`)
- Padding: `py-20`
- Container: `size="md"` for narrower width

### Typography
- Title: `text-3xl md:text-4xl font-bold mb-4`
- Subtitle: `text-xl text-white/90 mb-8 max-w-2xl mx-auto`
- Meta text: `text-white/70 text-sm`

### CTA Button
- Same white style as hero
- Shows price in button text

### Animations
- `ScrollReveal` on all content

---

## 7. Modals

### AuthModal
- Triggered when: Unauthenticated user clicks "Enroll"
- Contains: Login/Signup tabs with forms
- On success: Automatically shows PaymentModal

### PaymentModal (Order Confirmation)

```
┌─────────────────────────────────────────┐
│ Confirm Your Order                   ✕  │
├─────────────────────────────────────────┤
│ [Image] AI Engineer Cohort              │
│         12 weeks • Intermediate         │
├─────────────────────────────────────────┤
│ Billing Details                         │
│ Name      John Doe                      │
│ Email     john@example.com              │
│ Phone     9876543210                    │
├─────────────────────────────────────────┤
│ Order Summary                           │
│ ┌─────────────────────────────────────┐ │
│ │ Pay Upfront              ₹30,000    │ │
│ │ GST (18%)                ₹5,400     │ │
│ │ ─────────────────────────────────── │ │
│ │ Total                    ₹35,400    │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │     Confirm & Pay ₹35,400           │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ By proceeding, you agree to our ToS...  │
└─────────────────────────────────────────┘
```

#### Modal States
| State | Display |
|-------|---------|
| `idle` | Confirmation screen with order details |
| `creating-order` | Loader + "Creating Order..." |
| `processing-payment` | Loader + "Processing Payment..." |
| `verifying` | Loader + "Verifying Payment..." |
| `success` | CheckCircle + success message + Continue button |
| `failed` / `cancelled` | XCircle + error message + Cancel/Retry buttons |

#### Styling
- Overlay: `fixed inset-0 bg-black/80 z-50`
- Card: `max-w-lg w-full` (confirmation) / `max-w-md w-full` (status screens)
- Border radius: `rounded-2xl`

#### Course Info Row
- Image: `w-20 h-14 object-cover rounded-lg`
- Info: Name + duration/level

#### Order Summary Box
- Container: `bg-surface-1 rounded-xl p-4`
- Line items with flexbox `justify-between`
- Total highlighted: `text-xl font-bold text-primary`

#### Status Icons
- Container: `w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6`
- Success: `bg-success/20` with `CheckCircle` in `text-success`
- Error: `bg-error/20` with `XCircle` in `text-error`
- Loading: `Loader2` with `animate-spin`

---

## Animation Components Reference

| Component | Effect | Duration | Easing |
|-----------|--------|----------|--------|
| `ScrollReveal` | Fade up on viewport enter | 0.6s | easeOut |
| `StaggerContainer` | Orchestrates children animations | - | - |
| `StaggerItem` | Fade up with stagger | 0.4s | easeOut |
| `animate-bounce` | CSS bounce keyframes | infinite | - |
| `animate-spin` | CSS spin keyframes | infinite | linear |
| `transition-all duration-300` | Hover/state transitions | 300ms | default |

---

## Color Palette

### Cohort-Specific Gradients
| Cohort | Gradient Classes |
|--------|------------------|
| AI Engineer | `from-purple-500 to-indigo-600` |
| System Design | `from-emerald-500 to-teal-600` |
| AI Development | `from-orange-500 to-red-600` |

### Semantic Colors
| Token | Usage |
|-------|-------|
| `primary` | CTAs, selected states, accents |
| `success` | Beginner level, trust badges, success state |
| `warning` | Monthly plan badge, pricing badge |
| `error` | Advanced level, error state |
| `muted` | Secondary text, descriptions |
| `foreground` | Primary text |
| `background` | Page background |
| `surface-1` | Card backgrounds, inputs |
| `border` | Dividers, card borders |

---

## Responsive Behavior

| Breakpoint | Width | Layout Changes |
|------------|-------|----------------|
| Mobile | < 768px | Single column, stacked cards, inline module numbers |
| `md` | ≥ 768px | 2-col features, 3-col pricing, timeline layout starts |
| `lg` | ≥ 1024px | 3-col features, full timeline with alternating cards |

---

## Interaction Summary

| Element | Interaction | Feedback |
|---------|-------------|----------|
| Back link | Hover | Text color change |
| Feature card | Hover | Border glow, shadow, icon scale |
| Curriculum card | Hover | Shadow, border color |
| Pricing card | Click | Selection state with ring |
| Pricing card | Hover (unselected) | Border color, shadow |
| CTA buttons | Hover | Background opacity change |
| CTA buttons (glow) | Idle | Pulsing shadow animation |
| Modal close | Click | Modal dismisses |

---

## Areas for UI/UX Review

1. **Hero Section**
   - Is the information hierarchy clear?
   - Are the metadata badges scannable?
   - Does the price display communicate value effectively?

2. **Features Section**
   - Are 6 features too many/few?
   - Is the card design distinct enough from curriculum cards?

3. **Curriculum Timeline**
   - Is the alternating layout intuitive on desktop?
   - Does mobile view maintain clarity?

4. **Pricing Section**
   - Is plan selection obvious (clickable cards)?
   - Does the "Best Value" badge stand out appropriately?
   - Is the trust badges section effective?

5. **Payment Flow**
   - Is the confirmation modal reassuring?
   - Are loading states informative enough?
   - Is error recovery clear?

6. **Overall**
   - Is there sufficient visual hierarchy?
   - Are animations enhancing or distracting?
   - Is the mobile experience comparable to desktop?

---
