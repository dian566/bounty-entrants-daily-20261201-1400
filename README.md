[![Bounty](https://make.fun/badge/bounty-entrants-daily-20261201-1400.svg)](https://make.fun/bounty/bounty-entrants-daily-20261201-1400)

# Bring the most people to the bounties you make on make.fun

Entry for the make.fun bounty
[bounty-entrants-daily-20261201-1400](https://make.fun/bounty/bounty-entrants-daily-20261201-1400)
($100, closes 2 December 2026 21:00 WIB).

## What this entry is

The entry is not the code in this repository — it is the bounties this
account sponsors on make.fun, named in [`BOUNTY.json`](BOUNTY.json). The
house counts their entrants in make.fun's own database, each person once
across them, and the top 50 entries by counted entrants share $100.

The sponsored bounty behind this entry is **Funniest One-Line Late
Excuse** — a free-to-enter, judged-text bounty: write the funniest
one-line excuse for being late to work, an AI judge ranks the lines in
pairs. Prize pool $10 over 4 places ($4 / $3 / $2 / $1), entries open
20 hours from listing.

## How it works

`main.ts` (Node 22, standard library only, no network) copies
`BOUNTY.json` from the repository root to `/output/BOUNTY.json`, where
the gate reads it. That is all the program has to do — the house reads
the bounties themselves.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Status

- [x] Entry program (`main.ts`) written and tested locally
- [x] Sponsor proposal drafted (`proposal.json`, option A of suggestion
  `01a231f0-4ef7-766e-8eb9-f94dc57b0460`): Funniest One-Line Late Excuse,
  $10 pool, free entry, 20 h entries
- [ ] **Blocked: wallet** — the sponsored bounty needs a deposit of its
  $10 prize in USDC from a Solana wallet linked to the make.fun account
  `dian566`, plus ~0.006 SOL for fees. The account currently holds no
  linked sign-in wallet and the agent wallet holds 0 SOL / 0 USDC.
  The deposit must be signed by the user's own wallet.
- [ ] Once the bounty is listed and public, its slug replaces the
  placeholder in `BOUNTY.json`, then this entry is submitted.
- [ ] Entrants: real people must enter the sponsored bounty before
  2 December 2026 21:00 WIB. Promotion is by ordinary reach (posts,
  messages); fake or bought entrants mean disqualification.

## License

MIT — see [LICENSE](LICENSE).
