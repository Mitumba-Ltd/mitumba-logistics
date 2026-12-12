---
'@mitumbadotafrica/logistics-contract': minor
'@mitumbadotafrica/logistics': minor
---

Bale order parcel read.

- Contract: `BaleOrderParcelView` (`ShopBaleOrderParcelView` with `handover`, `BuyerBaleOrderParcelView`), `BaleParcelDestination`, `BaleParcelHandover`, `BaleParcelOrigin`, `BaleParcelOriginPoint`, `isShopBaleParcelView`, and the zod schemas `baleOrderParcelViewSchema` and `baleParcelHandoverSchema`.
- Client: `getBaleOrderParcel(orderId)`: `GET /logistics/bale-orders/:orderId/parcel`.
