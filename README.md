# 🏗️ BuildRight Construction — Modern Landing Site

A high-performance, modern, and fully responsive landing page for **BuildRight Construction**, built with React 19, Vite, Tailwind CSS v4, and Framer Motion. Features a dynamic dark/light mode toggle, smooth section navigation, sleek animations, interactive service showcases, testimonials, and contact forms.

---

## 🌐 Live Demo

🔗 **[Click Here to Visit Live Site](https://YOUR_LIVE_SITE_URL_HERE)** *(Replace this URL with your live deployed link)*

> **Note:** Update the link above with your live deployment URL after hosting on Vercel, Netlify, or your custom domain.

---

## ✨ Features

- 🎨 **Modern Aesthetics & Dynamic Themeing**: Supports dark and light modes with seamless persistence in `localStorage`.
- ⚡ **Lightning Fast Performance**: Built with Vite and React 19 for instantaneous builds and hot module replacement (HMR).
- 📱 **Fully Responsive Layout**: Crafted mobile-first to look stunning across desktop, tablet, and mobile displays.
- 🎭 **Smooth Micro-Animations**: Powered by Framer Motion for subtle scroll animations, mobile menu transitions, and active tab indicators.
- 🛠️ **Tailwind CSS v4 Integration**: Clean, utility-first CSS architecture with custom brand tokens.
- 📑 **Comprehensive Landing Sections**:
  - **Hero**: Eye-catching call-to-actions & stat badges.
  - **Services**: Detailed grid showcasing construction services & capabilities.
  - **About Us**: Enterprise stats, company background, and core values.
  - **Projects / Portfolio**: Featured construction projects with filter categories.
  - **Testimonials**: Verified client reviews and ratings.
  - **Contact**: Interactive inquiry form & company contact information.
- 🚀 **Vercel Ready**: Pre-configured `vercel.json` for single-page routing and instant deployment.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 📁 Project Structure

```text
Landing-Site/
├── public/
│   ├── favicon.svg        # Custom BuildRight construction icon
│   └── icons.svg
├── src/
│   ├── assets/            # Static assets & graphics
│   ├── components/        # React components (Layout, Sections, Common)
│   ├── data/              # Static content & site data
│   ├── hooks/             # Custom React hooks (useHeader, theme toggle)
│   ├── utils/             # Helper utilities
│   ├── App.jsx            # Main application layout
│   ├── index.css          # Design system tokens & global CSS
│   └── main.jsx           # Entry point
├── index.html             # HTML entry with custom branding & metadata
├── vercel.json            # Vercel deployment & routing configuration
└── package.json           # Dependencies and scripts
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18.0.0 or higher) installed on your machine.

### Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd Landing-Site
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

### Production Build

To create an optimized production bundle:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## ☁️ Deployment

### Deploying to Vercel (Recommended)

1. Push your code to GitHub / GitLab / Bitbucket.
2. Import your repository into [Vercel](https://vercel.com).
3. Vercel will automatically detect `vite` and build configuration via `vercel.json`.
4. Click **Deploy**.
5. Paste your live deployment URL into the **[Live Demo](#-live-demo)** section of this README!

---

## 📝 License

This project is licensed under the MIT License — feel free to customize and adapt it for your own construction or business landing pages.
