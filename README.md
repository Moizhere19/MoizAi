# MoizAi - Marketplace Listing Tracker

Discord pe real-time alerts jabh bhi **OLX**, **PakWheels** ya **Facebook Marketplace** pe
koi nayi listing aaye. Car/flip deal hunting ke liye banaya gaya — pehle jo dekh chuke ho,
wo dobara alert nahi hoti.

## Kaam kaise karta hai

1. Puppeteer (stealth) se listing pages scrape hote hain
2. Har nayi listing ko `seen_ads.json` / `seen_fb_ads.json` se compare kiya jata hai (dedupe)
3. Nayi mile to Discord webhook pe formatted embed alert jata hai
4. Purani listings ko dobara alert nahi karta

## Files

| File | Kaam |
|---|---|
| `olx-scraper.js` | OLX Pakistan listings monitor |
| `pakwheels-scraper.js` | PakWheels listings monitor |
| `fb_tracker.js` | Facebook Marketplace / ads tracker |
| `test_discord.js` | Webhook test (alert format check) |
| `.github/workflows/main.yml` | GitHub Actions: lint + test scan + SSH deploy |

## Setup

```bash
npm install
cp .env.example .env       # apna Discord webhook URL daalein
node olx-scraper.js
```

### Environment

| Variable | Zaroori | Kya hai |
|---|---|---|
| `DISCORD_WEBHOOK` | ✅ | Discord webhook URL jahan alerts jayenge |

> ⚠️ Webhook URL ko **kabhi code me hardcode na karein** — ye public ho jata hai aur koi bhi
> aapke channel me spam bhej sakta hai. `.env` use karein (gitignored).

## Tech

`Node.js` · `Puppeteer` (+ stealth plugin) · `axios` · `Discord Webhooks` · `GitHub Actions`

## Roadmap

- [ ] Price-drop tracking (listing ka price girne pe bhi alert)
- [ ] Config file se keyword/price filters
- [ ] Telegram + WhatsApp delivery
- [ ] Simple dashboard (dekhne ke liye kya kya mila)

## License

MIT
