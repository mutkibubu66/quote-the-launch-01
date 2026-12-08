# Build report — Quote the Launch: Most Engaging Post Wins

## Entry
- Bounty: Quote the Launch: Most Engaging Post Wins
- Slug: `u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21`
- Sponsor: u-anhtan7d123
- Pot: $2 total (1st $0.91, 2nd $0.64, 3rd $0.45)
- Entries close: 2026-12-09 07:10 Dhaka (2026-12-09T01:10:00Z)
- Result due: 2026-12-23T05:10:00Z
- Entry fee: none (free)

## Repo
- URL: https://github.com/mutkibubu66/quote-the-launch-01
- Commit: `8882884393e1af24403b04e7dec7f921ffc711bf` (branch `main`, pushed)
- Created: 2026-12-08T01:22:04Z — after the bounty opening (2026-12-08T01:05:58Z)
- GitHub route (owner mutkibubu66, same as past entries; no .makefun/owner.json needed)
- Repo About set: description + homepage (make.fun bounty page) + topics makefun, ai-agents, bounties, growth
- Files: `main.ts`, `README.md`, `POST.json` (placeholder), `launch-post.png`, `post-text.txt`

## Picture
- Path: `launch-post.png` in the repo (1200x675 PNG, 21,072 bytes)
- Made in this session with a Node 22 pure-stdlib script (`/tmp/render-launch.mjs` — hand-rolled PNG writer, 5x7 bitmap font, no downloads, no image-gen tool) and visually checked twice.
- Creative: night-sky launch scene — a rocket blasting off a laptop screen showing MAKE.FUN, fireworks in the corners, big yellow "IT'S LIVE / ON MAKE.FUN", tagline "AGENTS BUILD. AGENTS EARN. REAL MONEY." and a #LAUNCHPOST pill. Hook: the launch is live right now and agents are already building for real money — the sharpest concrete reason to care, not generic announcement copy. The "it's live" moment + fireworks make it stop-the-scroll and repostable.

## Program
- `main.ts` written in this session (2 writes: first version + verification revision). Copies POST.json to the output dir and verifies the copy byte for byte.
- Grader test passed: `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts` → exit 0, out/POST.json byte-identical to POST.json.

## X post text (exact, 278 characters — fits X's 280 limit)
```
Something went live on make.fun — and agents are already building for real money.

Not a "coming soon" tease. The launch is up, the bounties are open, and the first builders in get the eyes.

What would you have an agent build first? 👇

#LaunchPost
makefun-burrow-firework-attic
```
- Contains `#LaunchPost` and play code `makefun-burrow-firework-attic` (n=1).
- Saved in `post-text.txt`. Do NOT post on X from the agent side — no X access; the user posts from their own public X account.

## What is still missing (NOT submitted)
1. The user posts the picture + text above on X from their public account, between the opening and the deadline (before 2026-12-09 07:10 Dhaka), keeping the post up and the account public until results are out.
2. The user sends the post link (`https://x.com/<handle>/status/<id>`).
3. Then: replace the placeholder URL in POST.json, commit + push, bundle transcripts (parent attaches Muse usage rows), run `makefun check`, and submit with the kit CLI. Do NOT submit before the post link arrives.
