## SECTION 18: CRITICAL NOTES

### 18.1 Design Principles
**Consistency**: Every component must follow the color system, spacing scale, and typography hierarchy defined in this document.

**Accessibility**: All interactive elements must meet WCAG 2.1 AA standards with proper focus states and ARIA labels.

**Performance**: Keep bundle sizes minimal, lazy-load heavy components, and optimize images.

**Mobile-First**: Design for mobile screens first, then enhance for larger displays.

### 18.2 Common Pitfalls to Avoid
❌ Don't use custom colors outside the defined palette  
❌ Don't create inconsistent spacing (always use 8px grid)  
❌ Don't skip hover/active states on interactive elements  
❌ Don't forget safe area padding on iOS  
❌ Don't use touch targets smaller than 44x44px  
❌ Don't implement features without loading/error states  
❌ Don't use hardcoded z-index values (use scale: 10, 20, 30, 40, 50)

### 18.3 Quality Gates
Before considering any section complete:
✅ Component renders correctly on mobile (375px width)  
✅ All interactive states work (hover, active, focus, disabled)  
✅ Color contrast meets WCAG standards  
✅ Component is keyboard accessible  
✅ Loading and error states are implemented  
✅ Component is responsive across breakpoints  
✅ No console errors or warnings  
✅ Performance is acceptable (< 100ms render time)

---

## SECTION 19: RESOURCE LINKS

### Official Documentation
- Next.js: https://nextjs.org/docs
- React: https://react.dev
- Tailwind CSS: https://tailwindcss.com/docs
- Zustand: https://docs.pmnd.rs/zustand
- Ethers.js: https://docs.ethers.org/v5/
- Lucide Icons: https://lucide.dev

### Design References
- Binance App: https://www.binance.com (reference for layouts)
- Material Design: https://m3.material.io (accessibility guidelines)
- Apple HIG: https://developer.apple.com/design/human-interface-guidelines (iOS safe areas)

---

# RWA TRADING PLATFORM - COMPLETE INTERACTIONS MAP

## HOME SCREEN - ALL BUTTONS & INTERACTIONS

---

### TOP HEADER BAR (64px height)

#### Left Section

**1. HAMBURGER MENU BUTTON**
Visual: Three horizontal lines icon (Menu)
Size: 40x40px
Action: Opens Side Menu Drawer
Destination: Side Menu (see section below)
State: Default → Hover (lighter) → Active (pressed)

text

#### Center Section

**2. EXCHANGE TAB BUTTON** (Active by default)
Visual: "Exchange" text in pill shape
Size: Auto width × 36px
Action: Switches to Exchange view (Home/Markets/Trade)
Destination: Stays on current screen
State: Active (sage glow) / Inactive (gray)

text

**3. WALLET TAB BUTTON**
Visual: "Wallet" text in pill shape
Size: Auto width × 36px
Action: Switches to Wallet-only view
Destination: Wallet Tab content
State: Active (sage glow) / Inactive (gray)

text

#### Right Section

**4. SUPPORT BUTTON**
Visual: Headphones icon
Size: 40x40px
Action: Opens Support Bottom Sheet
Destination: Support Options Modal
→ Live Chat
→ FAQ
→ Submit Ticket
→ Contact Email
State: Default → Hover → Active

text

**5. SCAN QR BUTTON**
Visual: Scan icon
Size: 40x40px
Action: Opens Camera for QR Scanning
Destination: QR Scanner Screen
→ Scan Deposit Address
→ Scan Payment Request
→ Scan User Profile
State: Default → Hover → Active
Permission: Requests camera access

text

**6. NOTIFICATIONS BUTTON**
Visual: Bell icon with red badge (99+)
Size: 40x40px
Badge: 8x8px red dot
Action: Opens Notifications Panel
Destination: Notifications Screen
→ All Notifications
→ Order Updates
→ System Alerts
→ Price Alerts
State: Default → Hover → Active
Badge: Shows when unread exists

text

---

### BALANCE CARD SECTION

**7. BALANCE VISIBILITY TOGGLE**
Visual: Eye / Eye-off icon
Size: 32x32px
Action: Toggle balance visibility
Effect: Shows/hides all monetary values
State: Visible (Eye icon) / Hidden (Eye-off icon)
Scope: Affects all balances on screen
Storage: Saves preference to local state

text

**8. BALANCE DROPDOWN ARROW**
Visual: ChevronDown icon next to PNL
Size: 16x16px
Action: Expands balance details
Destination: Expanded Balance View
→ Asset Breakdown
→ PNL Details (24h, 7d, 30d)
→ Spot Wallet Balance
→ Funding Wallet Balance
State: Collapsed → Expanded (chevron rotates 180°)

text

**9. ADD FUNDS BUTTON** (Primary CTA)
Visual: Yellow/Amber gradient button
Size: Auto width × 44px (min-width: 120px)
Text: "Add Funds"
Action: Opens Add Funds Bottom Sheet
Destination: Funding Options Modal
→ Deposit Crypto
→ Buy with Fiat (Credit/Debit Card)
→ Bank Transfer
→ P2P Transfer
→ Third-party Payment
State: Default → Hover (darker) → Active (pressed/scaled)

text

---

### QUICK ACTIONS ROW (5 buttons)

**10. REWARDS HUB BUTTON**
Visual: Gift icon (violet background)
Size: 48x48px icon container
Label: "Rewards Hub" (12px below)
Action: Opens Rewards Dashboard
Destination: Rewards Screen
→ Daily Check-in
→ Staking Rewards
→ Referral Rewards
→ Trading Rebates
→ Completed Tasks
State: Default → Active (pressed)
Icon Color: Violet (#a78bfa)

text

**11. REFERRAL BUTTON**
Visual: Users icon (azure background)
Size: 48x48px icon container
Label: "Referral" (12px below)
Action: Opens Referral Program
Destination: Referral Screen
→ Your Referral Code
→ Share Link (WhatsApp, Telegram, Copy)
→ Referral Stats
→ Earnings History
→ Terms & Conditions
State: Default → Active (pressed)
Icon Color: Azure (#60a5fa)

text

**12. EARN BUTTON**
Visual: TrendingUp icon (emerald background)
Size: 48x48px icon container
Label: "Earn" (12px below)
Action: Opens Earn Products
Destination: Earn Screen
→ Flexible Savings
→ Locked Staking
→ DeFi Staking
→ Liquidity Farming
→ Current Positions
→ APY Comparison
State: Default → Active (pressed)
Icon Color: Emerald (#34d399)

text

**13. DEPOSIT BUTTON**
Visual: ArrowDownLeft icon (amber background)
Size: 48x48px icon container
Label: "Deposit" (12px below)
Action: Opens Deposit Flow
Destination: Deposit Screen
→ Select Asset Dropdown
→ Select Network Dropdown
→ Deposit Address (QR + Copy)
→ Recent Deposits
→ Minimum Deposit Warning
State: Default → Active (pressed)
Icon Color: Amber (#fbbf24)

text

**14. MORE BUTTON**
Visual: Grid icon (sage background)
Size: 48x48px icon container
Label: "More" (12px below)
Action: Opens More Options Menu
Destination: More Menu Bottom Sheet
→ Convert
→ History
→ API Management
→ Affiliate Program
→ Tax Reports
→ Security Settings
State: Default → Active (pressed)
Icon Color: Sage (#8fb5a3)

text

---

### PROMOTIONAL BANNER

**15. BANNER CLOSE BUTTON**
Visual: X icon (top-right corner)
Size: 24x24px
Action: Dismisses banner
Effect: Banner slides out, saves dismissal state
Storage: Don't show again for 24 hours
State: Default → Hover → Active

text

**16. BANNER JOIN BUTTON**
Visual: "Join" text button (violet theme)
Size: Auto width × 36px
Action: Opens promotion details
Destination: Promotion Detail Screen
→ Full Terms & Conditions
→ How to Participate
→ Eligibility Check
→ Opt-in Button
→ Countdown Timer
State: Default → Hover → Active

text

**17. BANNER ENTIRE AREA (excluding buttons)**
Visual: Entire banner card
Action: Opens promotion details (same as Join button)
Destination: Promotion Detail Screen
State: Default → Hover (slight brightness increase)

text

**18. CAROUSEL INDICATORS (3 dots)**
Visual: Horizontal dots at bottom
Size: Each 6px diameter
Action: Tap to switch banner
Effect: Carousel slides to selected banner
State: Active (18px width, pill shape) / Inactive (6px circle)
Auto-advance: Every 5 seconds

text

---

### ASSET CATEGORIES TABS

**19. FAVORITES TAB**
Visual: "Favorites" text with star icon
Size: Auto width × 36px
Action: Filters to favorited assets only
Effect: Shows only starred assets
State: Active (sage background) / Inactive (gray text)
Empty State: "No favorites yet. Tap ⭐ to add."

text

**20. HOT TAB** (Default Active)
Visual: "Hot" text with fire icon
Size: Auto width × 36px
Action: Shows trending/popular assets
Effect: Filters list by highest volume/activity
State: Active (sage background) / Inactive (gray text)
Sorting: By 24h volume descending

text

**21. ALPHA TAB**
Visual: "Alpha" text
Size: Auto width × 36px
Action: Shows alpha/new opportunities
Effect: Filters to new listings or high-growth assets
State: Active (sage background) / Inactive (gray text)
Sorting: By listing date or growth rate

text

**22. NEW TAB**
Visual: "New" text with badge
Size: Auto width × 36px
Action: Shows newly listed assets
Effect: Filters to assets listed in last 30 days
State: Active (sage background) / Inactive (gray text)
Badge: Shows count if new listings exist

text
