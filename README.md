# 🇪🇬 Egyptian APIs Hub

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Open Source Love](https://badges.frapsoft.com/os/v2/open-source.png?v=103)](https://github.com/Mahmoud-Anani/egypt-api-hub)

**A community-driven directory of Egyptian APIs — helping developers build solutions that simplify daily life for Egyptians and visitors.**

[Explore APIs](#-explore-apis) • [Features](#-features) • [Quick Start](#-quick-start) • [Contributing](#-contributing) • [License](#-license)

</div>

---

## 🎯 Our Mission

> **Egyptian APIs Hub** is an open community project dedicated to making Egyptian APIs accessible to developers worldwide. Our main goal is to **enable young developers to create programs that simplify daily life for both Egyptians and foreigners** — whether it's paying bills, finding locations, accessing government services, or building logistics solutions.

We believe that by providing easy access to Egyptian digital infrastructure through APIs, we can foster innovation and help build applications that make a real difference in people's lives.

---

## 🚀 Explore APIs

Browse through our curated collection of Egyptian APIs covering:

| Category                | Description                             | Examples                               |
| ----------------------- | --------------------------------------- | -------------------------------------- |
| 💳 **Payments**         | Payment gateways and mobile wallets     | Paymob, Fawry, Vodafone Cash, InstaPay |
| 🗺️ **Maps & Locations** | Mapping services and geolocation        | Yalla Super App, address lookup        |
| 🏛️ **Government**       | Government portals and citizen services | Digital Egypt, CAPMAS                  |
| 🚚 **Logistics**        | Delivery and shipping APIs              | Egypt Post, Bosta                      |
| 📱 **Telecom**          | SMS and mobile services                 | WE Telecom, Etisalat Misr              |
| 📊 **Data**             | Statistics and open data                | CAPMAS Open Data                       |
| 💹 **Finance**          | Stock market and financial data         | Egyptian Exchange (EGX)                |

---

## ✨ Features

- 🔍 **Smart Search** — Find APIs instantly with `Ctrl+K` search palette
- 🌐 **Bilingual Support** — Full Arabic (Egyptian dialect) and English translations
- 🎨 **Beautiful UI** — Modern, responsive design with dark mode support
- ⚡ **Fast & Lightweight** — Built with React 19 and TanStack for optimal performance
- 💫 **Smooth Animations** — Delightful micro-interactions and transitions
- 📱 **Mobile Responsive** — Works seamlessly on all devices
- 🌙 **Dark Mode** — Easy on the eyes day or night
- 🔗 **Direct Links** — Quick access to API documentation and websites
- 📦 **JSON API Endpoint** — Fetch all APIs programmatically via `/hub.json`

---

## 🔗 API Endpoint

Access all API data programmatically via our JSON endpoint:

```
GET /hub.json
```

### Example Usage

```javascript
// JavaScript
const response = await fetch('https://your-domain.com/hub.json');
const data = await response.json();
console.log(data.apis);

// Node.js
fetch('/hub.json')
  .then(res => res.json())
  .then(data => console.log(data));

// cURL
curl https://your-domain.com/hub.json
```

### Response Format

```json
{
  "apis": [
    {
      "name": "Paymob",
      "category": "Payments",
      "type": "Private",
      "description": "Leading Egyptian payment gateway supporting cards, wallets, and installments.",
      "website": "https://paymob.com"
    }
    // ... more APIs
  ]
}
```

You can also download the JSON file directly by visiting `/hub.json` in your browser.

---

## 🛠️ Tech Stack

| Technology              | Purpose               |
| ----------------------- | --------------------- |
| **React 19**            | UI library            |
| **TanStack Start**      | Routing and SSR       |
| **TanStack Router**     | Type-safe navigation  |
| **TanStack Query**      | Data fetching         |
| **Tailwind CSS v4**     | Styling               |
| **Radix UI**            | Accessible components |
| **Framer Motion**       | Animations            |
| **TypeScript**          | Type safety           |
| **Vercel / Cloudflare** | Deployment            |

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/Mahmoud-Anani/egypt-api-hub.git
cd egypt-api-hub

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
# Build the project
npm run build

# Preview production build
npm run preview
```

---

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. **Push your code to GitHub**

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/egypt-api-hub.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect the settings from `vercel.json`

3. **Configure Domain (Optional)**
   - In Vercel Dashboard → Settings → Domains
   - Add your custom domain (e.g., `api-hub.eg`)

That's it! Your app will be live at `https://your-project.vercel.app`

### Deploy to Cloudflare Workers

```bash
# Install Wrangler CLI
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Deploy
npm run build
wrangler deploy
```

### Static Hosting (Netlify, GitHub Pages, etc.)

Since this is a client-side React app with SSR support:

1. Build the project: `npm run build`
2. The static files are in `dist/client/`
3. Upload to your preferred hosting provider

---

## 📖 Project Structure

```
egypt-api-hub/
├── public/
│   └── hub.json          # API definitions
├── src/
│   ├── components/
│   │   ├── ui/           # Reusable UI components
│   │   ├── navbar.tsx    # Navigation header
│   │   ├── footer.tsx    # Page footer
│   │   ├── api-card.tsx  # API card component
│   │   └── search-dialog.tsx # Search palette (Ctrl+K)
│   ├── routes/
│   │   ├── index.tsx     # Home page
│   │   ├── hub.json.tsx  # JSON API endpoint
│   │   ├── docs.tsx      # Documentation pages
│   │   ├── docs.apis.tsx # All APIs page
│   │   ├── docs.categories.$category.tsx # Category page
│   │   ├── about.tsx     # About page
│   │   └── contribute.tsx# Contribute page
│   ├── lib/
│   │   ├── i18n.tsx      # Translations (EN/AR)
│   │   ├── hub.ts        # API data utilities
│   │   └── theme.tsx     # Theme context
│   └── styles.css        # Global styles
├── package.json
└── README.md
```

---

## 🤝 Contributing

We welcome contributions from the community! Here's how you can help:

### Ways to Contribute

- 🆕 **Add new APIs** — Found an Egyptian API we missed? Add it to `public/hub.json`
- 📝 **Improve documentation** — Help make the docs clearer
- 🐛 **Report bugs** — Open an issue with details
- 💡 **Suggest features** — Share your ideas for improvements
- 🌐 **Improve translations** — Make the Arabic translations more natural

### Adding a New API

1. Open `public/hub.json`
2. Add your API following this format:

```json
{
  "name": "API Name",
  "category": "Category",
  "type": "Private|Government|Public",
  "description": "Brief description of what the API does.",
  "website": "https://api-website.com"
}
```

3. Submit a pull request!

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- Built with ❤️ for the Egyptian developer community
- Inspired by similar API hubs from other countries
- Special thanks to all contributors who help make this project better

---

## 🌐 Connect With Us

- 💻 [GitHub Repository](https://github.com/Mahmoud-Anani/egypt-api-hub)
- 📢 [Open an Issue](https://github.com/Mahmoud-Anani/egypt-api-hub/issues)
- 🔧 [Submit a PR](https://github.com/Mahmoud-Anani/egypt-api-hub/pulls)

---

<div align="center">

**Made with ❤️ in Egypt 🇪🇬**

_Helping developers build a better tomorrow, one API at a time._

</div>
