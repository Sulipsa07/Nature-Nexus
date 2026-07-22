# NatureNexus: Frontend Architecture & Technical Specification

**Document Version:** 1.0.0  
**Domain:** Environmental Fundraising & verified Transparency Platform  
**Target Architecture:** React.js Frontend / Java Spring Boot (Upcoming)  

---

## 1. Executive Summary
NatureNexus is a next-generation fundraising and donation platform engineered to bridge the trust gap in the charitable sector. Built upon the principles of verifiable impact, the application prioritizes raw transparency, gamification, and social proof. The frontend is fully decoupled, module-driven, and designed with high-conversion UX patterns to prepare for integration with a backend Java Spring Boot REST API.

## 2. Technology Stack & Design System
- **Core Framework:** React (Functional Components, Hooks)
- **Routing:** React Router v6
- **Global State Management:** Redux (specifically mapping User Authentication Context)
- **Styling Architecture:** Tailwind CSS (employing custom utility classes for absolute visual control)
- **Design Persona:** "Earth & Trust" 
  - **Palettes:** Emerald tones, Teal gradients, clean Whites, Deep Grays.
  - **Aesthetics:** Glassmorphism (blur backgrounds), Micro-animations (hover states), and strict typographic hierarchy.

---

## 3. Directory Structure Architecture
The structure adheres strictly to separation of concerns, ensuring UI logic is detached from static data and forthcoming API services.

```text
nature-nexus/frontend/src/
├── categoriesData.js       # Centralized JSON store for static project mocks
├── App.jsx                 # Global Router & Layout Boundary
├── index.css               # Tailwind ingestion engine
├── main.jsx                # React DOM Mount Point
│
├── components/             # Reusable & Structural Components
│   ├── CategoryCard.jsx    # Standardized UI grid card for Donation features
│   ├── Footer.jsx          # Omni-present multi-column navigation footprint
│   ├── Navbar.jsx          # Scroll-aware Glassmorphic navigation & Auth-Dropdown
│   └── PaymentModal.jsx    # Secure Mock Payment Gateway component wrapper
│
├── pages/                  # Core Route Endpoints (Views)
│   ├── About.jsx           # Leadership & Origin Story
│   ├── Community.jsx       # Interactive Social Feed & Forum
│   ├── Contact.jsx         # Support form with mocked SMTP success states
│   ├── Dashboard.jsx       # Data Analyst configured KPI Tracker & Leaderboard
│   ├── Donation.jsx        # Project funding grid with real-time progress calculations
│   ├── Home.jsx            # High-conversion landing page & hero statistics
│   ├── Mission.jsx         # Dark-mode Vision 2030 Ecological Manifesto
│   ├── Partner.jsx         # B2B Corporate / NGO outreach page
│   └── Transparency.jsx    # (Proof of Impact) Data-heavy ledger & ROI tabs
```

---

## 4. Core Feature Modules

### 4.1. The Trust & Transparency Hub (`Dashboard.jsx`)
Architected from a BI (Business Intelligence) perspective, this route acts as a global monitor.
- **Unauthenticated View:** Exposes aggregate macro-metrics (Total Funds: $2.4M) and public activity logs to build immediate trust.
- **Authenticated View:** Dynamically merges Redux `user` state to display a "Personal Portfolio" layer.
- **Leaderboards:** Features tab-gated local vs. global donor rankings. If authenticated, the user is dynamically pushed into the local array (highlighted UI) to gamify future contributions.

### 4.2. Funding The Future (`Donation.jsx` & `PaymentModal.jsx`)
- **Card Grids:** Maps over `categoriesData.js` rendering interactive project tiles. Features mathematical algorithms to calculate frontend `progress percentages` driving visual funding bars.
- **Payment Integration Engine:** `PaymentModal` anticipates Stripe/Razorpay logic. Includes trusted preset amount buttons, secure CC input masks, and simulated `setTimeout` API delays resolving in a verifiable Transaction Receipt UI.

### 4.3. Proof of Impact (`Transparency.jsx`)
Re-branded to reflect actionable data, partitioned into modular tabs explicitly prepared for distinct backend microservices:
1. **Financial Ledger:** Fund distribution pie-charts and immutable audit logs.
2. **Field Validation:** Photo-verified timeline reports linked to external Third-Party Auditors.
3. **Ecological ROI:** Mathematical conversions translating physical dollars to exact ecological outputs (e.g., $100 = 1.2 Tons CO2e).

### 4.4. Community Hub (`Community.jsx`)
- **Social Framework:** Renders nested mock JSON payloads mapping Authors, Roles, Tags, and Replies.
- **Auth-Protected Posting:** Validates Redux user payload. If true, grants access to a `<textarea>` submission pipe pushing new posts locally to state arrays.

### 4.5. The Corporate Identity Core
- **`About.jsx`**: Features team avatars and the psychological "Why we built this" narrative.
- **`Mission.jsx`**: Heavily stylized dark-mode framework mapping the 2030 operational goals.
- **`Contact.jsx`**: Incorporates standard state-driven form validation preventing submission without constraints, defaulting to a success-UI loop.
- **`Partner.jsx`**: Positioned for enterprise engagement, optimizing taxonomy around "ESG Reports" and "Tax Adjustments."

---

## 5. Blueprint for Spring Boot Integration (Next Phase)

When transitioning to the Java backend architecture, follow this map:

1. **User Auth (`/api/v1/auth`)**: Replace the Redux mock login in `store/userSlice.js` to parse actual JWTs returned from Spring Security. 
2. **Dynamic Project Data (`GET /api/v1/projects`)**: Delete `categoriesData.js` and call this endpoint inside `useEffect()` on the `Donation.jsx` mount.
3. **Payment Intents (`POST /api/v1/payments/create-intent`)**: Connect securely to the `PaymentModal.jsx` step 2 execution phase.
4. **Social Interactions (`POST /api/v1/community/post`)**: Wire the submission handler in `Community.jsx` to push strings directly to the PostgreSQL database via Spring JPA.
5. **Ledger Aggregation (`GET /api/v1/transparency/metrics`)**: Use DTOs originating from your Java backend to supply the data graphs mapped in `Transparency.jsx`.

---
*Generated by NatureNexus Principal Systems Architect.*
