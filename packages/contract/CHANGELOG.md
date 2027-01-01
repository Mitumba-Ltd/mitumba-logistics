# @mitumbadotafrica/logistics-contract

## 0.8.0

### Minor Changes

- 4917bb3: The buyer's parcel view gains `stage` (`ready_to_collect` for a pickup waiting at its point), `origin` (the shop's town), `events` (the scan history with place and time) and `collection` (`ready`, `ready_since`, `hold_until`, the collection `code` and its `qr`), with their types (`ParcelStage`, `BuyerParcelScan`, `BuyerParcelCollection`) and schemas. All are optional, so a view from an older server still parses.

## 0.7.0

### Minor Changes

- 961a3ea: The shop's parcel view, retail and bale, gains `handover.code` (`ABCD-2345`) and `handover.qr_value` for the drop-off point or counter to read. Both are `null` when the partner collects at the stall, and absent from an older server.

## 0.6.0

### Minor Changes

- 282dcbb: Add `listPickupPoints({ market, city, near?, limit? })` and the `PickupPoint`, `PickupPointsQuery` and `PickupPointsResponse` types with their schemas: the public pickup points of a city with opening hours, nearest first when the buyer's area is given.

## 0.5.2

### Patch Changes

- 02414cb: The buyer's parcel receipt answers either order kind.

  - Contract: new type `BuyerParcelView` (`BuyerOrderParcelView | BuyerBaleOrderParcelView`) and guard `isBuyerBaleParcelView`, which narrows on `order_kind: 'bale'`.
  - Client: `confirmParcelReceived` returns `BuyerParcelView` instead of `BuyerOrderParcelView`, since a bale order's parcel answers with the bale buyer view. A caller that reads the returned parcel must narrow first (`isBuyerBaleParcelView`). No request or wire change.

## 0.5.1

### Patch Changes

- 5f8faf8: The shop parcel writes answer either order kind.

  - Contract: new type `ShopParcelView` (`ShopOrderParcelView | ShopBaleOrderParcelView`). `isShopBaleParcelView` now accepts a `ShopParcelView` too and narrows on `order_kind: 'bale'` with a handover.
  - Client: `markParcelReady` and `recordCounterHandover` return `ShopParcelView` instead of `ShopOrderParcelView`, since a bale order's parcel answers with the bale shop view. A caller that reads retail-only handover fields must narrow first (`!isShopBaleParcelView(view)`). No request or wire change.

## 0.5.0

### Minor Changes

- a7a8493: Bale order parcel read.

  - Contract: `BaleOrderParcelView` (`ShopBaleOrderParcelView` with `handover`, `BuyerBaleOrderParcelView`), `BaleParcelDestination`, `BaleParcelHandover`, `BaleParcelOrigin`, `BaleParcelOriginPoint`, `isShopBaleParcelView`, and the zod schemas `baleOrderParcelViewSchema` and `baleParcelHandoverSchema`.
  - Client: `getBaleOrderParcel(orderId)`: `GET /logistics/bale-orders/:orderId/parcel`.

## 0.4.0

### Minor Changes

- d029295: A basket item may name its variant (`variant_id`), so one listing can be two lines of a basket.

## 0.3.0

### Minor Changes

- 2e4ebe5: Order parcel handover.

  - Contract: `OrderParcelView` (`ShopOrderParcelView` with `handover`, `BuyerOrderParcelView`), `isShopParcelView`, `DeliverForMeOffer`, `MarkParcelReadyInput`, `RecordCounterHandoverInput`, and their zod schemas.
  - Client: `getOrderParcel`, `getDeliverForMeOffer`, `markParcelReady`, `recordCounterHandover`, `confirmParcelReceived`.
  - `LogisticsError.body` keeps the whole error body; `feeChangedOf(error)` reads the new fee from a `fee_changed` refusal.

## 0.2.0

### Minor Changes

- 19afcdd: Basket quotes for checkout: price each shop basket before any order exists, with one option per door method and one per nearby pickup hub.

  - Contract: `BasketQuoteRequest`, `BasketQuoteResponse`, `BasketQuote`, `BasketQuoteOption` (with `hub` and `eta`), `PickupHub`, plus seller `StoreOrigin` and `ListingPackage`, and their error codes.
  - Core: `quoteBaskets`, `getStoreOrigin`/`setStoreOrigin`, `getListingPackage`/`setListingPackage`, and the helpers `methodChoices`, `checkoutDeliveries`, `methodLabel`, `unavailableLabel`, `etaLabel` and `isQuoteExpired`.
  - React and native: `useBasketQuotes`, `BasketDeliveryPicker` and `PickupHubPicker`.
  - Per-package READMEs.

## 0.1.0

### Minor Changes

- 7af7068: Initial release of the Mitumba Logistics wire contract: carrier-neutral types and
  zod schemas for market discovery, quoting, parcel creation, parcel status with
  dual-surface tracking, and the buyer-facing next-action. Carrier ids and
  fulfilment methods are open/additive metadata; the contract carries zero backend
  logic and zero carrier implementations.
