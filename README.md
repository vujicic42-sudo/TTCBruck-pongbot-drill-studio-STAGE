# Pongbot Team Drill Studio STAGE v1.22.2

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
