Preview deployment test for Franchise HQ v2.2.

# Franchise HQ 2.2 — existing database integration preview

This source package preserves the v2.1 mobile football-themed interface and connects it to the Supabase table names and RPC argument names supplied during the existing TIDMO1K database upgrade. No database migration is included; do not rerun old v2.1 migrations. This is a preview, not a production-tested release.

## Deploy a preview first
Use a separate GitHub branch/repository and Netlify preview or test site. Preserve your existing production site and repository. Copy the contents of this directory (not the enclosing directory) to the root of the preview repository. Build command: `npm run build -- --target esnext`. Publish directory: `dist`. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to the existing project URL and public/publishable key. Never use a service role key in the frontend. A preview connected to your existing Supabase project still uses LIVE data, so create a separate test league for write tests. Configure authorized redirect URLs if using preview email confirmations or password resets. Do not overwrite your production branch until tested.

## Integration changes
- Announcements: title/message/created_by, publish/edit/delete RPCs.
- Team ownership: real team UUIDs, assignment/unassignment RPCs; can add a league team individually.
- Arena: pinned-post table and pin/reaction RPCs. The existing emoji choices are retained; exact permitted reaction values still need live verification.
- Score corrections: correct RPC argument names and audit columns; manager audit view.
- Invitations: join/renew/revoke restored RPCs.
- Leaderboard: verified columns and existing week/season displays.
- Import: upload JSON to staging, view history only. Exact-file SHA-256 is a client-generated duplicate hint, not server-verified canonical deduplication. No apply or auto-sync control because no apply RPC or genuine Madden export mapping has been verified.
- PWA: static cache version incremented, generic helmet fallback. Source helmet artwork from the prior package is retained; verify rights before public distribution.

## Validation and outstanding work
JavaScript syntax checks only; no verified production Vite build or live Supabase session. Confirm actual function behavior and RLS in a test league with admin, commissioner, owner, nonmember and anonymous accounts. Test invite expiration/revocation, announcement CRUD, reaction toggles, pins, assignments, pick deadline/locking/scoring and audited corrections. Verify two leagues are isolated and leaderboard ranks are accurate. Use a real Companion export before implementing automatic mapping or import application. Review any errors surfaced by the UI; missing policies/permissions must be fixed server-side, not bypassed. This preview does not replace a security audit.
