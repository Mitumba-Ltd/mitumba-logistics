# @mitumbadotafrica/logistics-native

## 0.3.8

### Patch Changes

- Updated dependencies [4917bb3]
  - @mitumbadotafrica/logistics@0.8.0

## 0.3.7

### Patch Changes

- Updated dependencies [961a3ea]
  - @mitumbadotafrica/logistics@0.7.0

## 0.3.6

### Patch Changes

- Updated dependencies [282dcbb]
  - @mitumbadotafrica/logistics@0.6.0

## 0.3.5

### Patch Changes

- Updated dependencies [02414cb]
  - @mitumbadotafrica/logistics@0.5.2

## 0.3.4

### Patch Changes

- Updated dependencies [5f8faf8]
  - @mitumbadotafrica/logistics@0.5.1

## 0.3.3

### Patch Changes

- Updated dependencies [a7a8493]
  - @mitumbadotafrica/logistics@0.5.0

## 0.3.2

### Patch Changes

- @mitumbadotafrica/logistics@0.4.1

## 0.3.1

### Patch Changes

- Updated dependencies [2e4ebe5]
  - @mitumbadotafrica/logistics@0.4.0

## 0.3.0

### Minor Changes

- 49f5993: Prices read the way buyers write them. New `formatPrice(amount, locale?)` writes the currency code then the amount, with decimals only when it has any (`KES 260`, `KES 260.50`), using the currency's own decimals. Every picker and the delivery line use it by default and take a `formatMoney` prop for the host's own formatter; `BasketDeliveryPicker` (web and native) also takes `showCarrier` to hide the partner name. A method shows `from` only when its options differ in price. `etaLabel` reads `Within 1 day` for a 0-1 day window instead of `Same day`, which is kept for a same-day window.

### Patch Changes

- Updated dependencies [49f5993]
  - @mitumbadotafrica/logistics@0.3.0

## 0.2.1

### Patch Changes

- Updated dependencies [b61e03e]
  - @mitumbadotafrica/logistics@0.2.1

## 0.2.0

### Minor Changes

- 19afcdd: Basket quotes for checkout: price each shop basket before any order exists, with one option per door method and one per nearby pickup hub.

  - Contract: `BasketQuoteRequest`, `BasketQuoteResponse`, `BasketQuote`, `BasketQuoteOption` (with `hub` and `eta`), `PickupHub`, plus seller `StoreOrigin` and `ListingPackage`, and their error codes.
  - Core: `quoteBaskets`, `getStoreOrigin`/`setStoreOrigin`, `getListingPackage`/`setListingPackage`, and the helpers `methodChoices`, `checkoutDeliveries`, `methodLabel`, `unavailableLabel`, `etaLabel` and `isQuoteExpired`.
  - React and native: `useBasketQuotes`, `BasketDeliveryPicker` and `PickupHubPicker`.
  - Per-package READMEs.

### Patch Changes

- Updated dependencies [19afcdd]
  - @mitumbadotafrica/logistics@0.2.0

## 0.1.0

### Minor Changes

- 9b5fdce: Initial release of the embedded React Native views: the useDeliveryQuote and
  useParcelTracking hooks and the DeliveryQuoteLine and ParcelTrackingView
  components, rendered with native primitives (no WebView). Inline delivery-quote
  and parcel-tracking UI with the dual-surface carrier tracking passthrough
  (tappable via Linking) and the action_required NextAction prompt. Unstyled and
  host-styleable; zero carrier logic.

### Patch Changes

- Updated dependencies [b20b298]
  - @mitumbadotafrica/logistics@0.1.0
