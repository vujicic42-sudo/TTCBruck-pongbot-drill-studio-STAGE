# Pongbot Team Drill Studio STAGE v1.23.0

## v1.23.0 changes
- Save reliability: all API calls detect an expired Cloudflare Access login (previously shown only as "Failed to fetch").
  A red banner offers "Sign in again" (popup via `/api/session?reauth=1`); after login the save is retried automatically.
- Unsaved changes are continuously backed up in the browser (localStorage) and offered for restore after reload/re-login.
- The login session is checked every 2 minutes and when the tab becomes visible; a warning appears 10 minutes before expiry.
- One automatic retry on network errors; failed-save log entries are queued locally and sent once the connection works.
- Changes made while a save is in progress stay marked as unsaved (no silent loss).
- Ball counter now uses the exact ball frequency sent to the robot and is timestamp-based (no drift in background tabs);
  it also ends when the robot reports the drill batch as finished.
- New level "NearNet" (filter, drill editor, CSV import). No database migration required.
- New file: `functions/api/session.js`.

---
## v1.22.2

Only new feature: reorder drills within the left drill library by drag and drop.

- Drag one library drill onto another to change the list order.
- The ordering is per coach and remains when a search or filter is cleared.
- While filtered, only matching drill positions are rearranged; hidden drills keep their relative positions.
- The existing Save button persists the ordering independently of drill JSON.
- Dragging a drill from the library into My sections still works as before.
- No changes to Bluetooth, robot commands, timer, ball count, CSV, filters, or section behavior.

## Migration (required before deploying)
Run `migrations/0004_drill_library_order.sql` once in Cloudflare D1 database `pongbot-stage-db`.
The migration creates one small order record per coaching profile, without rewriting drills.

## Deployment
Upload the extracted contents into the STAGE repository root. Do not upload `node_modules` or `dist`. Dashboard bindings remain unchanged; no Wrangler configuration is included.
