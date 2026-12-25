# MAISON BAKRI — PARIS • MILANO
### Haute Couture & Luxury Ready-To-Wear E-Commerce Platform

![Maison BAKRI](https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1200&auto=format&fit=crop)

An ultra-luxury, full-stack digital flagship for **Maison BAKRI**, tailored with an editorial Noir & Champagne Gold aesthetic, Python Flask & SQLite backend, and an intelligent client authentication and bespoke commission gatekeeper.

---

## ✦ Key Architectural Features

### 1. Mandatory Order Authentication Gatekeeper
- **Guest Browsing & Bag Management**: Guests can freely explore the catalog, filter by collection (*Haute Couture*, *Tailored Menswear*, *Silk & Cashmere*, *Artisanal Leather*), view garment specifications, and curate pieces in their shopping bag.
- **Pre-Order Authentication Gate**: Clicking **"Proceed to Bespoke Commission"** prompts a mandatory authentication gate if the guest is not logged in.
- **Cart Preservation**: The client's shopping bag is preserved intact across login/signup. Once authenticated, the system seamlessly transitions directly into the **Bespoke Checkout Dialog**.
- **Backend Enforcement**: The `/api/orders` REST endpoint enforces a strict `401 Unauthorized` check, ensuring orders cannot be commissioned without a valid verified session.

### 2. Private Client Salon & Dossier (Profile Management)
- **VIP Client Dashboard**:
  - Salutation (Monsieur, Madame, Lady, Lord, Dr., Mx.)
  - Full Legal Name / Username
  - Tailoring Gender / Fit (*Pour Homme*, *Pour Femme*, *Unisexe*)
  - Personal Style Bio & Wardrobe Philosophy
  - Archival Commissions & Order History with live status tracking (*In Atelier Hand-Pressing*, *Dispatched White-Glove*)
  - Assigned Dedicated Atelier Concierge (*Mme. Geneviève Laurent*)
- **Dual Presentation**:
  - In-modal **Private Client Salon** accessible on `index.html` via the monogram crest in the header.
  - Standalone immersive editorial sanctuary on `login.html`.

### 3. Multi-Step Bespoke Commission Checkout
- **Destination**: White-Glove Courier delivery address, suite, city, country, and concierge phone.
- **Packaging & Presentation**: Complimentary BAKRI Monogram Keepsake Box & Silk-Satin Ribbon, plus personalized handwritten calligraphed card.
- **Settlement Authorization**:
  - Centurion / Black Card
  - Direct Swiss Wire Transfer
  - Apple Pay VIP Biometric
- **Official Commission Receipt**: Displays order reference code (e.g., `#MB-2026-8577`), destination, settlement method, dedicated concierge, and direct link to salon archival dossier.

### 4. Dual-Mode Client Architecture
- Runs seamlessly via **Flask REST API + SQLite Database** (`http://127.0.0.1:5000/`).
- Includes a graceful fallback to **LocalStorage** if accessed as static standalone HTML files, ensuring zero breakage regardless of how the project is launched.

---

## ✦ Quick Start & Execution

### Running the Full-Stack Python Server
```bash
python server.py
```
Open your browser and navigate to:
```
http://127.0.0.1:5000/
```

### Pre-Configured VIP Demo Client
- **Email**: `alistair@bakri-salon.com`
- **Password**: `MaisonBakri2026!`
- **Name**: Lord Alistair Sterling
- **Tier**: Haute Connoisseur & Atelier Patron
- *Quick Demo Button*: Click **"✦ Quick VIP Demo"** in any sign-in dialog for instant 1-click access.

---

## ✦ REST API Specification

| Endpoint | Method | Description | Auth Required |
|---|---|---|---|
| `/api/auth/register` | `POST` | Register a new client dossier (Name, Email, Password, Salutation, Gender, Bio) | No |
| `/api/auth/login` | `POST` | Authenticate client and establish session | No |
| `/api/auth/logout` | `POST` | Safely exit Private Client Salon | Yes |
| `/api/auth/me` | `GET` | Retrieve current authenticated client dossier | No |
| `/api/auth/profile` | `PUT` | Update Legal Name, Salutation, Gender, or Style Bio | Yes |
| `/api/products` | `GET` | Retrieve luxury catalog with category and search query filters | No |
| `/api/products/<id>` | `GET` | Retrieve individual garment specifications | No |
| `/api/orders` | `GET` | Fetch authenticated client's archival commissions | **Yes (401)** |
| `/api/orders` | `POST` | Authorize bespoke commission order | **Yes (401)** |
| `/api/appointments` | `POST` | Request private salon consultation in Paris, Milan, London, or Dubai | No |
| `/api/newsletter` | `POST` | Subscribe to private runway invitations and lookbook previews | No |

---

## ✦ Directory Structure

```
BAKRI/
├── app.js               # Main storefront engine, bag drawer, gatekeeper, checkout & salon dialogs
├── auth.js              # Dual-mode authentication, profile, & orders client engine
├── styles.css           # Noir & Champagne Gold luxury styling, responsive grid, bespoke checkout UI
├── index.html           # Main digital flagship storefront & bespoke checkout
├── login.html           # Standalone Private Client Salon & editorial sanctuary
├── models.py            # SQLAlchemy models (User, Product, Order, Appointment, Newsletter)
├── seed_data.py         # 8 curated luxury products & Lord Alistair Sterling VIP dossier
├── server.py            # Flask backend, static routing, session management, & REST API
├── bakri.db             # SQLite database containing seeded products & clients
└── README.md            # Platform documentation & operational guide
```

---
*© 2026 Maison BAKRI Paris • Milano. All rights reserved.*
