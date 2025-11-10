# Racing Betting Game - Design Guidelines

## Design Approach

**Reference-Based: Modern Gaming + Live Betting Platforms**
Drawing inspiration from real-time betting interfaces (DraftKings, FanDuel) combined with racing game aesthetics for an exciting, high-energy experience.

**Core Principles:**
- High-energy racing aesthetics with real-time excitement
- Clear, intuitive betting mechanics
- Trust and transparency in multiplayer interactions
- Immediate visual feedback for all actions

---

## Typography

**Primary Font:** "Rajdhani" (Google Fonts) - Bold, technical racing aesthetic
- Race Timer/Countdown: 700 weight, 48-72px
- Car Numbers/Odds: 700 weight, 32-48px
- Betting Amounts: 600 weight, 24-32px
- UI Labels: 500 weight, 14-16px

**Secondary Font:** "Inter" (Google Fonts) - Clean readability
- Body text, descriptions, instructions: 400-500 weight, 14-16px
- Small labels, timestamps: 400 weight, 12-14px

---

## Layout System

**Spacing Units:** Tailwind units of 2, 4, 6, 8, 12, 16
- Component padding: p-4, p-6
- Section gaps: gap-4, gap-6, gap-8
- Margins: m-4, m-6, m-8

**Grid Structure:**
- Main viewport: 70% racing track + 30% betting sidebar (desktop)
- Mobile: Stacked - racing track full-width, betting panel below
- Betting grid: 3-column layout for car selection cards

---

## Core Components

### Racing Track Section
**Full-width animated race area:**
- 3 horizontal racing lanes with lane dividers
- Animated car sprites moving left-to-right
- Finish line visualization on right edge
- Countdown timer overlay (top-center, large and prominent)
- Race status indicator: "BETTING OPEN" / "RACING" / "CALCULATING WINNERS"
- Real-time car position tracking with smooth animations

### Car Selection Cards
**3 identical cards for Car 1, Car 2, Car 3:**
- Large car number badge (prominent)
- Current total bets display
- Odds indicator (2.8x multiplier)
- Number of active bets counter
- Quick-bet action button
- Visual state: Default / Selected / Won / Lost

### Betting Interface Panel
**Fixed sidebar (desktop) / collapsible drawer (mobile):**
- Wallet connection status at top
- Available SOL balance display
- Selected car highlight
- Bet amount input with min/max validation (0.01-100 SOL)
- Increment buttons (+0.1, +1, +10, Max)
- Place Bet primary action button
- Active bets list with car, amount, potential payout
- Clear All Bets secondary button

### Live Feed Component
**Real-time multiplayer activity:**
- Scrolling list of recent bets from all users
- Entry format: "User ABC bet 0.5 SOL on Car 2"
- Auto-updating with WebSocket data
- Limited to last 20 entries
- Positioned below betting panel or as overlay tab

### Race Results Modal
**Post-race overlay:**
- Winning car announcement with celebration visual
- Your winnings/losses summary
- Payout breakdown for winning bets
- Next race countdown (90 seconds)
- Race history access button
- Close/Continue to next race CTA

### Race History Table
**Collapsible section:**
- Last 10 races data
- Columns: Race #, Winner, Your Bet, Result, Payout
- Timestamp for each race
- Filter toggle for "My Bets Only"

### Countdown Timer
**Prominent visual element:**
- Large circular or bar timer display
- Color progression: green → yellow → red as time expires
- Clear status text: "Next race in: MM:SS"
- Auto-transitions to "RACING" state

---

## Interaction Patterns

### Betting Flow
1. User selects car (card highlights)
2. Enters bet amount (real-time validation)
3. Confirms bet (adds to active bets list)
4. Can place multiple bets on different cars
5. Betting locks when countdown reaches 0

### Race Animation
- Smooth acceleration from start line
- Variable speed for drama (randomized outcome)
- Winner crosses finish line first with visual effect
- 2-3 second result display before payout calculation

### Real-time Updates
- All user bets appear in live feed instantly
- Total bet amounts update on car cards
- Race progress synced across all connected users
- Winner determination happens server-side

---

## Responsive Breakpoints

**Desktop (lg:):**
- Side-by-side: Track 70% + Betting sidebar 30%
- All components visible simultaneously

**Tablet (md:):**
- Track above, betting panel below
- Car cards in 3-column grid

**Mobile (base):**
- Stacked vertical layout
- Racing track full-width
- Car cards in single column
- Sticky betting CTA button at bottom
- Slide-up betting drawer on selection

---

## Images

**Racing Track Background:**
- Asphalt texture or racing circuit pattern
- Subtle grid lines for racing lanes
- Checkered flag pattern near finish line

**Car Sprites:**
- 3 distinct car designs (different models/styles)
- Side-view perspective for horizontal racing
- Animated wheel rotation during race
- Size: ~150-200px width per car

**Decorative Elements:**
- Racing flag icons for status indicators
- Trophy icon for winners
- Cryptocurrency/SOL token icon for betting amounts
- Speedometer or gauge graphics for timer visualization

---

## Special Considerations

**Trust Indicators:**
- Transparent bet display showing all players
- Clear payout calculations
- Blockchain transaction confirmations
- Provably fair racing algorithm explanation (info tooltip)

**Performance:**
- Optimize WebSocket connections for multiplayer
- Smooth 60fps racing animations
- Lazy load race history
- Efficient bet state management

**Accessibility:**
- High contrast for betting amounts and race status
- Screen reader announcements for race start/end
- Keyboard navigation for betting interface
- Clear error states for failed transactions