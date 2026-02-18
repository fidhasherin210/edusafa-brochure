# 📄 PRODUCT REQUIREMENTS DOCUMENT (PRD)
## Single Page Brochure Website

(With Logo Reveal Intro + Challenges & Our Approach)

### 1️⃣ Project Overview
*   **Type:** Single Page Brochure Website
*   **Goal:** Brand Presence + Lead Conversion
*   **Target Users:** Institutional decision makers / business owners
*   **Tone:** Premium, strategic, confident
*   **Animation Level:** Medium (Elegant & Smooth)

### 2️⃣ Page Flow Structure
Single scroll layout with smooth scrolling.
1.  **Hero** (Lottie Intro → Logo Reveal)
2.  **About Us**
3.  **Challenges & Our Approach**
4.  **Features**
5.  **Contact Details**
6.  **Footer**

### 3️⃣ Section-Level Requirements

#### 🏁 1️⃣ HERO SECTION
**(Lottie Intro + Logo Reveal Experience)**
**🎯 Objective:** Create a premium first impression and brand memory.

**🎬 Animation Flow (Mandatory Logic)**
*   **Phase 1 – Intro Animation**
    *   Fullscreen Lottie animation
    *   Background: neutral (white / dark based on theme)
    *   AutoPlay: true
    *   Loop: false
    *   Duration: 3–5 seconds
    *   Scroll disabled
*   **Phase 2 – Transition**
    *   Lottie fades out (opacity 1 → 0)
    *   Smooth background transition
    *   Logo fades in center (0.8s ease-in)
*   **Phase 3 – Static Hero State**
    *   Centered Layout:
    *   Logo (Large)
    *   Short Tagline (1 line)
    *   Optional CTA button: “Explore” (Scroll to About section)

**💡 UX Rule**
*   No clutter.
*   No heavy text.
*   Hero = identity, not explanation.

#### 🏢 2️⃣ ABOUT US SECTION
**🎯 Objective:** Build credibility & trust quickly.

**Layout (Desktop)**
*   **Left:** Company image / abstract illustration
*   **Right:**
    *   Title: “About Us”
    *   3–4 line description
    *   Optional highlight stats:
        *   100+ Clients
        *   5+ Years Experience
        *   24/7 Support

**Animation**
*   Fade-up on scroll
*   Delay: 0.2s
*   Smooth transition (0.6s duration)

#### 🧩 3️⃣ CHALLENGES & OUR APPROACH
**(Replaces Problem & Solution)**
**🎯 Objective:** Position brand as strategic solution provider.

**Section Title:** Challenges & Our Approach
**Subtext:** Understanding complexity. Delivering clarity.

**Layout (Desktop Split)**
*   **LEFT → Challenges**
*   **RIGHT → Our Approach**
*   Vertical spacing between both.

**🔺 Challenges Column**
*   **Title:** The Challenges Organizations Face
*   **4 elegant cards:**
    1.  Fragmented systems and disconnected workflows
    2.  Manual operations slowing efficiency
    3.  Limited real-time visibility
    4.  Communication gaps across teams
*   **Design:**
    *   Neutral background
    *   Soft border
    *   Muted icon
    *   Light shadow
*   **Animation:**
    *   Slide from left
    *   Stagger 0.15s

**🔷 Our Approach Column**
*   **Title:** Our Strategic Approach
*   **4 aligned cards:**
    1.  Unified digital ecosystem
    2.  Smart automation frameworks
    3.  Real-time analytics dashboards
    4.  Seamless communication integration
*   **Design:**
    *   Primary brand accent border
    *   Slight hover highlight
    *   Elevated shadow
*   **Animation:**
    *   Slide from right
    *   Stagger 0.15s

**Visual Psychology**
*   Challenges → subtle grey
*   Approach → brand accent
*   Creates emotional resolution visually.

**Mobile Layout**
*   Stack vertically: Challenges → Divider → Our Approach
*   Animation: fade-up only.

#### ⭐ 4️⃣ FEATURES SECTION
**🎯 Objective:** Clearly communicate core capabilities.

**Layout**
*   Grid Layout:
    *   Desktop → 3 columns
    *   Tablet → 2 columns
    *   Mobile → 1 column

**Feature Card Structure**
*   Each card includes:
    *   Icon
    *   Feature title
    *   1-line explanation

**Example Features:**
1.  Smart Dashboard
2.  Attendance Tracking
3.  Fee Management
4.  Advanced Reports
5.  Communication Tools
6.  Admin Control Panel

**UI Styling**
*   Border radius: 14px
*   Soft shadow
*   Hover scale: 1.03
*   Transition: 0.3s ease
*   Clean spacing (32px section padding minimum)

#### 📞 5️⃣ CONTACT DETAILS SECTION
**🎯 Objective:** Generate inquiries.

**Layout**
*   Centered section.
*   Includes:
    *   Section title
    *   Phone number
    *   Email address
    *   Office location
    *   WhatsApp button
*   Optional: Minimal contact form (Name, Email, Message, Submit button)

**CTA Design**
*   Primary button: Solid brand color
*   Hover: Slight elevation + glow

**Animation**
*   Fade-up (0.6s)
*   Buttons micro interaction on hover.

#### 🦶 6️⃣ FOOTER
**Structure**
*   Small logo
*   Quick navigation links
*   Social icons
*   Copyright
*   Privacy link
*   Background slightly darker than previous section.

### 4️⃣ Global Design System
**🎨 Color Palette**
*   Primary brand color
*   Secondary accent
*   Neutral background
*   Soft grey text
*   Contrast ratio accessible (WCAG friendly).

**🖋 Typography**
*   **Heading:** Bold modern font
*   **Body:** Clean sans-serif
*   **Line height:** 1.6
*   **Letter spacing:** subtle (0.5px for headings)

**🧭 Spacing System**
*   **Section padding:**
    *   80–120px desktop
    *   60px mobile
*   Consistent spacing rhythm.

### 5️⃣ Performance Requirements
*   Lottie file < 500kb
*   Lazy load images
*   Use optimized SVG icons
*   Avoid heavy parallax
*   Target load time: under 3 seconds

### 6️⃣ Tech Stack Recommendation
*   **Frontend:** React, Tailwind CSS, Lottie React, Framer Motion (for scroll animations)
*   **Deployment:** Vercel / Netlify

### 7️⃣ User Journey Summary
User visits → Premium intro animation → Brand identity clear → Understands company → Sees strategic thinking → Understands features → Finds contact → Converts.
