# Saba — Website & App Project

Owned by **ANDY GENERAL TRADING LLC** (New Mexico, USA).

Restaurant website and city guide for **Saba**: the original restaurant in Guangzhou (25+ years) and its Yiwu branch. It is built to become a downloadable app later.

## What's in the site

| Page | What it shows |
|---|---|
| Home | Welcome, years serving Guangzhou, links to both city guides |
| Menu | Your menu designs, page by page (swipe on phones) |
| Locations | Both restaurants: address, address in Chinese for taxi drivers, phone, hours, map link |
| Guangzhou | Two tabs: **Markets** and **Tourism**, with search |
| Yiwu | Two tabs: **Markets** and **Tourism**, with search |
| Hotels | "Coming soon" page for future hotel partners |
| Privacy Policy / Terms of Use | Legal pages, linked in the footer (text in `data/legal.js`) |

## Project structure

```
saba/
├── index.html            page layout (header, footer)
├── css/style.css         all colours, fonts and design
├── js/app.js             pages and navigation
├── data/content.js       ALL TEXT: brand, menu list, branches, markets, tourism
├── data/legal.js         Privacy Policy and Terms of Use text
├── assets/
│   ├── logo.svg          Saba logo (sharp vector, traced from your file)
│   ├── logo-mono.svg     one-colour logo for stamps, printing, dark backgrounds
│   ├── ruins.svg         Saba ruins line drawing (sharp vector)
│   ├── originals/        your original image files
│   └── menu/             ← add your menu images here: menu-1.jpg, menu-2.jpg …
├── manifest.webmanifest  makes the site installable as an app
└── sw.js                 lets the app work offline
```

## How to add your material

1. **Logo:** done (`assets/logo.svg`). If you have the logo's original design file (AI, EPS, PDF or SVG), replace this file with it for a perfect match.
2. **Menu designs:** save them in `assets/menu/` as `menu-1.jpg`, `menu-2.jpg`, … To use other names or more pages, edit the `menu:` list in `data/content.js`.
3. **Restaurant details:** fill every `TODO` in `data/content.js` (addresses in English and Chinese, phone, hours, opening year, WeChat ID). WeChat is the only public contact; put a QR image at `assets/wechat-qr.png` and set `wechatQR` to show it.
4. **Markets & tourism:** each place is a block in `data/content.js`. Copy a block to add one. The current entries are a starter list. Please check each one.

To preview, open `index.html` in a browser.

## Roadmap

**Phase 1 — Website (now)**
- [x] Site structure, design, city guides, starter content
- [x] Logo and Saba ruins drawing added
- [ ] Add menu designs, real branch details
- [ ] Review and expand markets & tourism lists (photos for each place)
- [ ] Languages: English, 中文, العربية (decide which)
- [ ] Domain name + hosting (one that loads fast **inside China**, e.g. Alibaba Cloud / Tencent Cloud; ICP filing needed for mainland hosting)

**Phase 2 — App**
- [ ] The site is already an installable web app (PWA). "Add to home screen" works once it's hosted on https.
- [ ] Store apps: wrap the same code with Capacitor for **Google Play** and **Apple App Store**
- [ ] Chinese Android stores (Huawei, Xiaomi, Tencent MyApp…). Google Play isn't available in mainland China.
- [ ] Possibly a **WeChat Mini Program**, the main way people in China use apps like this
- [ ] Move content from `content.js` into a small database or admin panel so the team can edit without code
- [ ] Download & usage analytics to track progress toward 1M downloads

**Phase 3 — Hotel partnerships (after 1M downloads)**
- [ ] Hotel listings per city (photos, price range, distance to markets / Saba)
- [ ] Booking or referral links with commission tracking
- [ ] Partner dashboard for hotels

## Notes
- Map links open **Amap (高德地图)**, which works in China. Google Maps does not.
- All text is in `data/content.js` and is shown safely as plain text, so editing it can't break the page.
