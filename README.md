# 🍅 JamFokus

> A minimal Pomodoro timer web app with daily inspiration quotes.

---

## Features

- **Pomodoro Timer** — Focus (25 min), Short Break (5 min), Long Break (15 min)
- **Progress Ring** — visual countdown ring that changes color per mode
- **Daily Quotes** — random motivational quote fetched via API on every load, refreshable anytime
- **Session Counter** — tracks how many focus sessions you've completed
- **Info Modal** — pop-up guide explaining the Pomodoro Technique
- **Finish Modal** — custom completion message per mode
- **Lightweight** — no database, no tracking, no login

---

## Design

| Element | Value |
|---|---|
| Background | `#f0faf0` — leaf green muda |
| Primary accent | `#E74C3C` — tomato red |
| Dark accent | `#C0392B` — deep tomato |
| Leaf green | `#27AE60` — short break & borders |
| Text primary | `#1a2e1a` — deep forest |
| Text muted | `#4a7c59` — sage green |

---

## Project Structure

```
jamfokus/
│
├── Dashboard.html      # Struktur halaman + Tailwind CSS
└── script.js       # Timer logic, quote fetch, modal handling
```

---

---

## How the Timer Works

```
Focus (25 min) → Short Break (5 min) → [repeat x4] → Long Break (15 min)
```

| Mode | Durasi | Warna Ring |
|---|---|---|
| Focus | 25 menit | Merah tomat |
| Short Break | 5 menit | Hijau daun |
| Long Break | 15 menit | Biru |

---

## API

Quote diambil dari [DummyJSON](https://dummyjson.com/quotes/random) — gratis, no API key needed.

```js
GET https://dummyjson.com/quotes/random
```

Fallback quote tampil otomatis jika fetch gagal (misal: offline).

---

## Tech Stack

| | |
|---|---|
| HTML | Struktur halaman |
| Tailwind CSS (CDN) | Styling utility-first |
| Vanilla JavaScript | Timer logic & interaksi |
| Google Fonts — Inter | Typography |
| DummyJSON API | Random quotes |

---

## Notes

- Semua state ada di memory — refresh halaman akan reset timer
- Tidak ada data yang disimpan ke server atau localStorage
- Kompatibel di semua browser modern

---

## Author
**sanursalima** — © 2026
