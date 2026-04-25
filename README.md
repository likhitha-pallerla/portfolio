# Likhitha Pallerla — Portfolio

A premium, animated, single-page portfolio. **Zero dependencies, vanilla HTML/CSS/JS.**

## Features

- 🎨 Dark theme with neon gradient accents (purple → cyan → pink)
- ✨ Animated particle background with connecting lines
- 🖱️ Custom cursor with magnetic hover states
- ⌨️ Typing animation in the hero
- 📊 Animated stat counters
- 🎭 Scroll-reveal animations (IntersectionObserver)
- 📜 Vertical timeline for experience
- 💫 Parallax gradient orbs that follow the mouse
- 📱 Fully responsive + reduced-motion support
- ⚡ ~0 KB JS dependencies, loads in milliseconds

## Local preview

Just open `index.html` in your browser, or run a tiny dev server:

```powershell
# Python (any version)
python -m http.server 8000
# Then visit http://localhost:8000
```

## Deploy free (pick one)

### 1. GitHub Pages (recommended)
```powershell
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/portfolio.git
git push -u origin main
```
Then on GitHub → Repo → **Settings → Pages** → Deploy from `main` branch / root. Live in ~1 minute.

### 2. Netlify
- Drag & drop this folder onto https://app.netlify.com/drop — done.

### 3. Vercel
```powershell
npm i -g vercel
vercel
```
Accept defaults. Done.

### 4. Cloudflare Pages
- Connect your GitHub repo at https://pages.cloudflare.com — automatic deploys.

## Customizing

| Where | What |
|---|---|
| `index.html` | Content: hero text, experience, awards, contact links |
| `mentorship.html` | Mentorship plans, prices, testimonials, FAQ |
| `styles.css` | `:root` variables = the entire color system |
| `mentorship.css` | Pricing/modal/FAQ styles |
| `script.js` | `roles[]` array = typing animation strings |
| `mentorship.js` | **`CONFIG` object — set your UPI ID & Razorpay payment links** |
| `resume/Likhitha_Resume.pdf` | Your CV (linked from the hero "Download CV" button) |

## 💳 UPI Payments

Mentorship payments go straight to your UPI ID — **`7981583743@icici`** — set in `mentorship.js`.

When a user clicks "Book Now":
1. A modal opens showing a **QR code** (auto-generated, includes plan name + amount)
2. **Mobile users** can tap "Open UPI App" → opens GPay/PhonePe/Paytm with everything pre-filled
3. **Desktop users** scan the QR with their phone
4. There's also a one-click **copy button** for the UPI ID
5. After paying, they email you the txn ID → you confirm + send Calendly link

No KYC, no merchant account, no fees. Money lands directly in your bank account.

To change the UPI ID, edit `CONFIG.upiId` in **`mentorship.js`** (top of the file).

## File tree
```
personal dashboard/
├── index.html         ← main portfolio
├── mentorship.html    ← mentorship & booking page
├── styles.css         ← shared design system
├── mentorship.css     ← pricing/modal styles
├── script.js          ← cursor, particles, animations
├── mentorship.js      ← payment modal & booking
├── README.md
└── resume/
    └── Likhitha_Resume.pdf
```

Built with ☕ and curiosity.
