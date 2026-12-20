# Micah's Krillion

Micah's Krillion is a clone of OpenKrillion. The OpenKrillion source is [VulcanEon/openkrillion.com-service](https://github.com/VulcanEon/openkrillion.com-service).

Play the game at [micahthepro.github.io/Micah-s-Krillion](https://micahthepro.github.io/Micah-s-Krillion/). The game API runs on the Cloudflare Worker [micahs-krillion.micah-nordlund.workers.dev](https://micahs-krillion.micah-nordlund.workers.dev).

Seven prompts, 25 seconds each. Familiar answers float; rarer answers sink deeper. One daily dive uses the same prompts for everyone and resets at midnight America/New_York. Unlimited dives use the same clock and scoring, and they do not change the daily score or streak.

## Run locally

Use Node.js 24 or newer and npm.

```sh
git clone https://github.com/MicahThePro/Micah-s-Krillion.git
cd Micah-s-Krillion
npm ci
npm run build
npm run db:local
npm run dev
```

Open `http://localhost:3051`. Wrangler runs a local Worker and a SQLite-backed D1 database. Local data stays in the ignored `.wrangler/` folder.

## Hosting

GitHub Pages serves the static game from this repository. The Pages pages call the Worker at `https://micahs-krillion.micah-nordlund.workers.dev`. Production Worker settings live in `wrangler.production.jsonc`, including the D1 database `micahs-krillion`.

Daily prompts and accepted answers come from the local bank in `src/bank.mjs`. The bank has dozens of prompts. Each dive draws 7 different prompts, and unlimited dives skip prompts this browser already saw that day when enough unused prompts remain. Open answer lists are large and include common aliases, but they are not a claim that every conceivable answer is present. This deployment does not use R2. This repository has no GitHub Actions workflow.

To publish the Worker after a local check:

```sh
npm test
npm run build
npm run check
npx wrangler deploy --config wrangler.production.jsonc
```

## Checks

```sh
npm test
npm run build
npm run check
node scripts/browser-audit.mjs http://localhost:3051 output/playwright/audit
```

## License and attribution

Application code is MIT licensed. The copyright notice for the OpenKrillion contributors is in [LICENSE](LICENSE). Font, icon, and original-game notes are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

The original game is [krillion.io](https://krillion.io). Micah's Krillion is independent and is not affiliated with that site. This repository uses its own prompts and answer lists.
