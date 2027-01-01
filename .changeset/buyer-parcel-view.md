---
'@mitumbadotafrica/logistics-contract': minor
'@mitumbadotafrica/logistics': minor
---

The buyer's parcel view gains `stage` (`ready_to_collect` for a pickup waiting at its point), `origin` (the shop's town), `events` (the scan history with place and time) and `collection` (`ready`, `ready_since`, `hold_until`, the collection `code` and its `qr`), with their types (`ParcelStage`, `BuyerParcelScan`, `BuyerParcelCollection`) and schemas. All are optional, so a view from an older server still parses.
