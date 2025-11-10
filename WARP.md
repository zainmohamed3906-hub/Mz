# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

**Envaro AI** (also referenced as "Enviro AI" in some files) is a static website for an AI-driven smart farming platform. The project focuses on three core agricultural services:
1. Smart Water Management - AI-powered irrigation optimization
2. Fertilizer Optimizer - Soil health recommendations
3. Crop Health Monitoring - Disease detection and crop monitoring

The site integrates Google Gemini AI for the Smart Water Management chat interface.

## Architecture & Structure

### File Organization
```
/
├── index.html              # Homepage (entry point)
├── about.html              # Company mission/vision
├── services.html           # Service overview with cards
├── signup.html             # User registration form
├── login.html              # User login form
├── water.html              # Smart Water Management AI chat interface
├── crops.html              # Crop Health service page (empty/placeholder)
├── fhf.html                # Fertilizer Optimizer page (empty/placeholder)
├── css/
│   ├── header&footer.css   # Shared header/footer styles (all pages)
│   ├── home.css            # Homepage-specific styles
│   ├── about.css
│   ├── services.css
│   ├── signup.css
│   ├── login.css
│   ├── water.css           # Water service page styles
│   └── water-chat.css      # Water chat interface styles
├── js/
│   ├── common.js           # Shared JavaScript (mobile menu toggle)
│   ├── config.js           # API configuration
│   └── water-chat.js       # Water chat AI functionality
└── img/                    # Image assets (logos, icons, service images)
```

### Key Design Patterns

**Shared Components:**
- All HTML pages use consistent header (`enviro-header`) and footer (`enviro-footer`) structure
- Header includes: logo link, navigation menu (Home/About/Services/Sign Up), mobile menu button
- Footer includes: logo, quick links, contact info (support@envaro.ai, +20 123 456 7890), social icons
- Mobile menu toggle is centralized in `js/common.js` (loaded on all pages)

**CSS Architecture:**
- `header&footer.css` contains all shared layout styles (header, footer, navigation)
- Page-specific CSS files handle unique layouts for each page
- Inline styles have been extracted to external CSS files for better maintainability
- Color scheme: Green gradient theme (#2a7f62, #38a68c), gold accents (#ffd700)
- Responsive design with mobile breakpoints

**JavaScript Architecture:**
- `js/common.js` contains shared functionality (mobile menu toggle) loaded on all pages
- `js/config.js` stores API configuration (Gemini API key and endpoint)
- `js/water-chat.js` contains the AI chat logic for water.html
- All inline JavaScript has been extracted to external files for better code organization

**Navigation Links:**
- All filenames now use consistent lowercase naming convention
- Internal navigation: `index.html`, `about.html`, `services.html`, `signup.html`, `login.html`
- Service detail pages: `water.html`, `crops.html`, `fhf.html`

## Development Commands

This is a static HTML/CSS/JavaScript website. No build process required.

### Running Locally
```powershell
# Serve the site using Python (if available)
python -m http.server 8000

# Or using Node.js http-server (if installed)
npx http-server . -p 8000

# Then open browser to http://localhost:8000/Index.html
```

### File Validation
```powershell
# Check for broken HTML links (requires linkchecker or similar)
# No linting commands currently configured
```

## Important Implementation Details

### AI Integration (water.html)
- Uses Google Gemini API (`gemini-pro` model) for conversational AI
- **SECURITY ISSUE:** API key is stored in `js/config.js`
  - Current key: `AIzaSyDRXcNpN8yvMvNOJFoi-y7bKD0tYqlDE8U`
  - Should be moved to backend/environment variable in production
- Chat functionality is in `js/water-chat.js`
- Chat interface maintains conversation history in `conversationHistory` array
- API endpoint configured in `js/config.js`
- Styles separated into `css/water-chat.css`

### Bilingual Content
- Most pages are in English
- `water.html` chat interface uses Arabic (`lang="ar"`, Arabic placeholders/messages)
- Comments in some files mix Arabic and English

### Incomplete Features
- `crops.html` and `fhf.html` are empty placeholder files
- Forms in `signup.html` and `login.html` have no backend integration (no form action/submission logic)
- Modal overlay in `services.html` is defined but not used

### Mobile Responsiveness
- All pages implement mobile menu toggle via `.enviro-menu-btn`
- Menu button uses hamburger icon (☰)
- Navigation becomes collapsible on mobile via `.active` class toggle

## File Naming Conventions

**Standardized naming:**
- All HTML files now use lowercase naming: `index.html`, `about.html`, `services.html`, `signup.html`, `login.html`, `water.html`
- CSS files follow lowercase convention, except `header&footer.css` which retains ampersand
- JavaScript files use kebab-case: `common.js`, `config.js`, `water-chat.js`

When creating new files, use lowercase naming for HTML/CSS and kebab-case for JavaScript.

## Common Edits

### Adding a New Page
1. Create HTML file in root directory
2. Copy header/footer structure from existing page
3. Link `css/header&footer.css` and create page-specific CSS
4. Add page link to navigation in all existing pages
5. Update footer quick links section

### Updating Shared Styles
- Edit `css/header&footer.css` for header/footer/navigation changes
- Changes automatically apply to all pages

### Adding Service Detail Page
- Follow pattern from `water.html`
- Service cards in `services.html` link to detail pages via `<a href="[service].html">`
- Ensure consistent styling with existing service pages
- Use external CSS and JS files instead of inline code

### Adding JavaScript Functionality
- Add shared functionality to `js/common.js`
- Create page-specific JS files for complex features (follow `water-chat.js` pattern)
- Store configuration in `js/config.js` when appropriate

## Security Notes

- Move API key from `js/config.js` to secure backend before deploying to production
- No authentication/authorization implemented for login/signup forms
- No HTTPS enforcement or security headers configured
- Forms lack CSRF protection and server-side validation

## Code Organization Best Practices

- All pages now use external CSS files (no inline styles)
- All pages use external JavaScript files (no inline scripts)
- Shared JavaScript functionality is centralized in `js/common.js`
- Configuration is separated into `js/config.js`
- CSS and JS files follow modular, maintainable structure
