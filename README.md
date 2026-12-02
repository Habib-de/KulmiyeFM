# Kulmiye FM 90.9 — Garissa

Official web platform for **Kulmiye FM (90.9 MHz)**, a 24/7 community and commercial radio station based in Garissa, Kenya. Built with React and Tailwind CSS, the site showcases live station information, programming schedules, local news updates, community initiatives, and advertising packages.

## Features

- **24/7 Broadcast Overview:** Highlights coverage areas, studio facilities, and multilingual programming in **Somali, Swahili, English, and Borana**.
- **Latest News & Admin Portal:** Public news section (`LatestNews`) paired with a built-in news management view accessible via `#admin-news`.
- **Programs & Community:** Dedicated sections for daily radio shows, mission/vision, and local community engagement.
- **Advertising & Contact:** Information for commercial partners, studio contacts, and cookie consent compliance.

## Tech Stack

- **Frontend:** React (Hooks)
- **Styling:** Tailwind CSS
- **Routing:** Hash-based view switching (`#admin-news`)

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com
   cd kulmiye-fm-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## Admin Access

To access the news publishing interface locally or in production, append `#admin-news` to the site URL:
```text
http://localhost:5173/#admin-news
```


