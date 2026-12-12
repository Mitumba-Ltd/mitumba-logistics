---
'@mitumbadotafrica/logistics-contract': patch
'@mitumbadotafrica/logistics': patch
---

The buyer's parcel receipt answers either order kind.

- Contract: new type `BuyerParcelView` (`BuyerOrderParcelView | BuyerBaleOrderParcelView`) and guard `isBuyerBaleParcelView`, which narrows on `order_kind: 'bale'`.
- Client: `confirmParcelReceived` returns `BuyerParcelView` instead of `BuyerOrderParcelView`, since a bale order's parcel answers with the bale buyer view. A caller that reads the returned parcel must narrow first (`isBuyerBaleParcelView`). No request or wire change.
