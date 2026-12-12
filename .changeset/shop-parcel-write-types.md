---
'@mitumbadotafrica/logistics-contract': patch
'@mitumbadotafrica/logistics': patch
---

The shop parcel writes answer either order kind.

- Contract: new type `ShopParcelView` (`ShopOrderParcelView | ShopBaleOrderParcelView`). `isShopBaleParcelView` now accepts a `ShopParcelView` too and narrows on `order_kind: 'bale'` with a handover.
- Client: `markParcelReady` and `recordCounterHandover` return `ShopParcelView` instead of `ShopOrderParcelView`, since a bale order's parcel answers with the bale shop view. A caller that reads retail-only handover fields must narrow first (`!isShopBaleParcelView(view)`). No request or wire change.
