# VoyaTrail 🏕️  

VoyaTrail is a universal, premium travel discovery and adventure tour booking mobile application frontend. Designed with a meticulous nature-first aesthetic, it delivers a high-fidelity visual experience optimized both for native devices and responsive web environments.

The app's design features a warm off-white cream background (`#F6F1EC`), energetic primary coral/orange accents (`#FF6F4D`), and a sleek absolute matte black navigation pill (`#191D1F`), providing a state-of-the-art visual flow.

---

## 📱 VoyaTrail Visual Interface Showcase

### 1. Cohesive Onboarding & Authentication Flow

| 01. Welcome Onboarding | 02. Curate Adventure | 03. Trust & Booking |
| :---: | :---: | :---: |
| <img src="screenshots/01_Onboarding_Step1.png" width="280" /> | <img src="screenshots/02_Onboarding_Step2.png" width="280" /> | <img src="screenshots/03_Onboarding_Step3.png" width="280" /> |
| Step 1: Trail overlook scenery at sunrise | Step 2: Glacial lake hiking path | Step 3: Rocky mountain peak triumph |

| 04. Sleek Authentication | 05. Secure Sign Up |
| :---: | :---: |
| <img src="screenshots/04_Login_Screen.png" width="280" /> | <img src="screenshots/05_SignUp_Screen.png" width="280" /> |
| Login screen with Apple & Google SVG buttons | Registration form with Terms agreement |

---

### 2. Nature Discovery & Tour Booking

| 06. Explore Home | 07. Destination Details | 08. Date & Guest Selector |
| :---: | :---: | :---: |
| <img src="screenshots/06_Home_Discover.png" width="280" /> | <img src="screenshots/07_Destination_Details.png" width="280" /> | <img src="screenshots/08_Booking_Screen.png" width="280" /> |
| Categories and trending adventures list | Overlapping details sheet and vector map | Horizontal date grid and guest counter |

| 09. Live Billing Math | 10. Printable Digital Ticket |
| :---: | :---: |
| <img src="screenshots/09_Booking_Calculated.png" width="280" /> | <img src="screenshots/10_Ticket_Confirmation.png" width="280" /> |
| Upgrades and reactive cost summaries | Booking code and mock barcode checkout |

---

### 3. Advanced Catalog Explorer & Sheets

| 11. Search Explore Grid | 12. Multi-Criteria Filters | 13. Persistent Bookmarks |
| :---: | :---: | :---: |
| <img src="screenshots/11_Explore_Catalog.png" width="280" /> | <img src="screenshots/12_Explore_Filters.png" width="280" /> | <img src="screenshots/13_Saved_Favorites.png" width="280" /> |
| Two-column search results catalogue | Price sorting & star rating overlays | Persisted heart likes list |

| 14. Traveler Settings | 15. Payment Sheet | 16. Language & Region |
| :---: | :---: | :---: |
| <img src="screenshots/14_Profile_Settings.png" width="280" /> | <img src="screenshots/15_Profile_Payment_Methods.png" width="280" /> | <img src="screenshots/16_Profile_Languages.png" width="280" /> |
| Account preferences and notifications | Apple & Google Pay bottom sheet selectors | Multi-currency regional sheets |

---

## 🌟 Key Features & Interactive Flows

### 1. Unified Visual Narrative Onboarding
Rather than using disconnected stock scenery, VoyaTrail features a **3-step cohesive hiking trail journey** that tells an evocative story of an alpine expedition:
* **Step 1: Discover Untamed Beauty:** The traveler stands at a high rocky overlook at sunrise, planning her route towards distant mountain valleys.
* **Step 2: Curate Your Adventure:** The same traveler walks along a pine-lined trail next to a pristine turquoise glacial lake.
* **Step 3: Travel with Trust:** The traveler stands triumphantly at the highest rocky peak, looking down at the path she traveled.

### 2. Universal Chassis Mockup Frame
When loaded in standard web browsers, VoyaTrail auto-detects the platform and renders inside a beautifully styled **390x844 simulated iOS device chassis** centered on a clean background, complete with speaker notch, shadow borders, and a simulated iOS status bar. When deployed on native iOS or Android devices, it compiles full-bleed dynamically.

### 3. Session Guard Redirection & Authentication
* **Router Guards:** Real-time checking on `/` mounts. If `localStorage` credentials evaluate to unauthenticated, the app dynamically replaces routes to the Onboarding slider smoothly.
* **Input Interfaces:** Interactive prefilled text inputs for quick mock testing, custom toggleable password show/hide eye triggers, and click-agreement terms check boxes.
* **Secure Logout:** Settings trigger a tailored, beautiful popup alert prompting for verification; confirming drops the session token and routes back to authentication.

### 4. Interactive Booking calculations
* **Upgrade Packages:** Multi-tiered selector cards (Sunrise Walk, Full Day, Private Guide).
* **Live Guest Counter:** Fluid increment/decrement buttons automatically multiply base prices and package values.
* **Real-time Receipt:** Displaying active base tour costs, upgrade package subtotals, and overall combined totals.
* **Digital Barcodes:** Checkout generates simulated secure tickets complete with booking codes (`VT-2048`) and printable barcodes.

### 5. Persistent Bookmarking
Tapping the heart icon on any destination card synchronizes active bookmarks across the catalog, persistently loading and saving state locally using `localStorage` on Web.

### 6. Tap-To-Dismiss Modals
Built-in customized modal sheets (Search Filters, Payment Methods, Region and Language) support intuitive backdrop tapping. Touching the translucent space outside the active cards closes them instantly, while nested child click event propagation (`e.stopPropagation()`) protects interaction inside the menus.

---

## 💻 Tech Stack & Universal Libraries

* **Universal Core:** Universal compile targets utilizing **Expo SDK 56** and **React 19.2**.
* **File-Based Routing:** Robust multi-page routing handled by **Expo Router 56**.
* **Vector Graphics:** Scalable, sharp vector graphics supplied by **Lucide React Native**.
* **Simple Icons SVG Integration:** Official Apple & Google brand logos rendered with high-precision paths using **React Native SVG** for high fidelity across web and mobile.
* **Universal Rendering:** Dynamic styled viewport configurations using **React Native Web**.

---

## 🏗️ Software Architecture & Directory Layout

The codebase follows a modular, scalable folder layout that segregates presentation components, routing pages, constants, and contexts:

```
VoyaTrail/
├── assets/                  # High-Fidelity AI Scenery Assets & Tab Icons
├── scripts/                 # Automated scripts & E2E Screenshot Engines
└── src/
    ├── app/                 # Routing Pages & Stack Layers
    │   ├── booking/         # Live receipt calculations ([id].tsx)
    │   ├── destination/     # Hero image screens & map overlays ([id].tsx)
    │   ├── _layout.tsx      # Main layout, Frame Injection & State Contexts
    │   ├── explore.tsx      # Two-column grid search, sort, and rating filters
    │   ├── index.tsx        # Discovery Home screen & Category snappers
    │   ├── onboarding.tsx   # Dynamic visual onboarding slideshow
    │   ├── login.tsx        # SVG-driven social credential verification
    │   └── profile.tsx      # Payment sheets, region toggles, and session drops
    ├── components/          # Reusable UI presentation layers
    │   ├── AppAlert.tsx     # Custom simulated alert dialogs
    │   ├── PhoneFrame.tsx   # Virtual 390x844 web frame chassis wrapper
    │   ├── BottomNav.tsx    # Sleek rounded navigation pill
    │   ├── SearchBar.tsx    # Search input and filters trigger
    │   └── MapPreview.tsx   # Fictional vector map illustrations
    ├── constants/           # Core themes, sizes, and local mock database
    │   ├── colors.ts        # Warm cream HSL palette configurations
    │   ├── spacing.ts       # Uniform border radiuses and layout padding
    │   └── mockData.ts      # Nature-first destination packages
    └── context/             # Global states
        └── FavoritesContext.tsx
```

---

## 🤖 Automated End-to-End Screenshot Engine

VoyaTrail includes an advanced, automated E2E browser screenshot tool built on **Puppeteer**. 

The engine compiles the app locally, runs a headless browser, bypasses guards by simulating credentials, clicks through every onboarding transition, navigates bottom nav tabs, opens filters, details, and bottom sheets, and collects **16 perfect mockup screenshots** in a folder on your Desktop!

### Captured Screens List:
1. `01_Onboarding_Step1.png` - Trail overlook scenery at sunrise
2. `02_Onboarding_Step2.png` - Turquoise alpine lake hiker walking
3. `03_Onboarding_Step3.png` - Rocky mountain peak triumph
4. `04_Login_Screen.png` - Sign In screen with Apple & Google SVG buttons
5. `05_SignUp_Screen.png` - Sign Up layout with Terms agreement
6. `06_Home_Discover.png` - Home screen showing categoric adventures
7. `07_Destination_Details.png` - Sliding info sheet, avatars, and map overlay
8. `08_Booking_Screen.png` - Calendar grid date chooser
9. `09_Booking_Calculated.png` - Dynamic pricing calculations and package chosen
10. `10_Ticket_Confirmation.png` - Printable digital ticket barcode
11. `11_Explore_Catalog.png` - Responsive search explore results
12. `12_Explore_Filters.png` - Sliding star rating and price sorting modal
13. `13_Saved_Favorites.png` - Persistent liked destinations
14. `14_Profile_Settings.png` - Toggle settings switches and account menus
15. `15_Profile_Payment_Methods.png` - Bottom sheets payment option select
16. `16_Profile_Languages.png` - Regional currency and language selector

### Run the screenshot script:
To automatically refresh and capture your entire mobile application stack locally:
```bash
node scripts/capture_screenshots.js
```

---

## 🚀 Execution & Developer Setup

To deploy the application locally and start exploring the nature trails:

```bash
# 1. Clone the repository
git clone https://github.com/mutlukurt/VoyaTrail.git
cd VoyaTrail

# 2. Install universal dependencies
npm install

# 3. Launch the universal bundler
npx expo start --web
```
