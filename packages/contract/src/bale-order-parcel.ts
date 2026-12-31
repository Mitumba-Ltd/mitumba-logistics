import { z } from 'zod'
import { LOGISTICS_CONTRACT_VERSION } from './version'
import { moneySchema } from './money'
import { parcelStatusSchema, type ParcelStatus } from './parcel'
import type { CarrierId } from './carrier'
import type { FulfilmentMethod } from './market'
import type { BuyerOrderParcelView, OrderParcelCounterReceipt, OrderParcelTracking, ShopOrderParcelView } from './order-parcel'

/**
 * A courier bale order's parcel, as `GET /logistics/bale-orders/:orderId/parcel`
 * returns it, for the order's buyer or its shop's team. It differs from a retail
 * order's parcel (`OrderParcelView`): it names the load (`pieces`, `weight_kg`),
 * a door destination has no label, and the shop's handover names the depot the
 * bales leave from. The collection code is never in either view.
 */

/** Where the bales go. A point is a pickup point or branch; a door is the buyer's address. */
export type BaleParcelDestination =
  | { kind: 'point'; name: string | null; address: string | null }
  | { kind: 'door'; line1: string; city: string; region: string }

/** The depot the bales leave from. */
export interface BaleParcelOrigin {
  depot_name: string | null
  address: string | null
  region_id: string
}

/** The partner's first point, where the shop drops a point-method parcel off. */
export interface BaleParcelOriginPoint {
  node_id: string
  name: string | null
  address: string | null
}

/** The shop's part: get the parcel ready and hand it over before the deadline. */
export interface BaleParcelHandover {
  /** When the parcel must be with the partner (ISO 8601). */
  deadline: string | null
  /** The partner's rider collects at the depot (door methods): nothing to drop off. */
  collected_at_stall: boolean
  origin: BaleParcelOrigin
  /** Where to drop off, for a point method. */
  origin_point: BaleParcelOriginPoint | null
  /** The shop has done its part: chosen the first mile, or the partner is booked to collect. */
  ready: boolean
  /** How the parcel reaches the partner's first point. Bales only ever `self_drop`. */
  first_mile: { mode: 'self_drop' } | null
  /** Set once a counter partner's handover is recorded. */
  counter_receipt: OrderParcelCounterReceipt | null  /**
   * A short code for the drop-off point or the counter to read, `ABCD-2345`: the same on every read, derived from the
   * parcel. Not the buyer's collection code. `null` when nobody drops the parcel off (the partner collects at the stall);
   * absent from an older server.
   */
  code?: string | null
  /** What a QR for the drop-off point carries: `mitumba:handover:1:<parcel id>:<code without the hyphen>`. Same rules as `code`. */
  qr_value?: string | null
}

interface BaleOrderParcelViewBase {
  version: typeof LOGISTICS_CONTRACT_VERSION
  order_kind: 'bale'
  parcel_id: string
  order_id: string
  status: ParcelStatus
  method: FulfilmentMethod
  carrier: CarrierId
  /** The partner's display name. */
  carrier_name: string
  /** `counter` partners take parcels at a counter and need the waybill recorded. */
  tier: 'api' | 'counter' | null
  /** Bales in the parcel. */
  pieces: number
  /** Weight of the whole parcel in kilograms. */
  weight_kg: number
  tracking: OrderParcelTracking
  eta: { min_days: number; max_days: number } | null
  destination: BaleParcelDestination
  updated_at: string
}

/** The shop's view of a bale order's parcel: with the handover. */
export interface ShopBaleOrderParcelView extends BaleOrderParcelViewBase {
  handover: BaleParcelHandover
}

/** The buyer's view of a bale order's parcel: no handover. */
export type BuyerBaleOrderParcelView = BaleOrderParcelViewBase

export type BaleOrderParcelView = ShopBaleOrderParcelView | BuyerBaleOrderParcelView

/**
 * The shop's view of a parcel of either order kind, as `markParcelReady` and `recordCounterHandover`
 * answer it. A retail order's parcel is a `ShopOrderParcelView`; a bale order's is a
 * `ShopBaleOrderParcelView` (it names `order_kind: 'bale'`). Tell them apart with `isShopBaleParcelView`.
 */
export type ShopParcelView = ShopOrderParcelView | ShopBaleOrderParcelView

/**
 * Whether a parcel view is the shop's view of a bale order's parcel: it names `order_kind: 'bale'` and
 * carries the handover. A retail view is accepted too and is never a bale view.
 */
export function isShopBaleParcelView(view: BaleOrderParcelView | ShopParcelView): view is ShopBaleOrderParcelView {
  return 'order_kind' in view && view.order_kind === 'bale' && 'handover' in view
}

/**
 * The buyer's view of a parcel of either order kind, as `confirmParcelReceived` answers it. A retail order's
 * parcel is a `BuyerOrderParcelView`; a bale order's is a `BuyerBaleOrderParcelView` (it names
 * `order_kind: 'bale'`). Tell them apart with `isBuyerBaleParcelView`.
 */
export type BuyerParcelView = BuyerOrderParcelView | BuyerBaleOrderParcelView

/**
 * Whether a parcel view is the buyer's view of a bale order's parcel: it names `order_kind: 'bale'`. A retail
 * view is never a bale view.
 */
export function isBuyerBaleParcelView(view: BuyerParcelView): view is BuyerBaleOrderParcelView {
  return 'order_kind' in view && view.order_kind === 'bale'
}

const baleParcelBaseSchema = z.object({
  version: z.literal(LOGISTICS_CONTRACT_VERSION),
  order_kind: z.literal('bale'),
  parcel_id: z.string().min(1),
  order_id: z.string().min(1),
  status: parcelStatusSchema,
  method: z.string().min(1),
  carrier: z.string().min(1),
  carrier_name: z.string(),
  tier: z.enum(['api', 'counter']).nullable(),
  pieces: z.number().int().nonnegative(),
  weight_kg: z.number().nonnegative(),
  tracking: z.object({ tracking_number: z.string().nullable(), tracking_url: z.string().nullable(), tracking_website: z.string().nullable() }),
  eta: z.object({ min_days: z.number().int().nonnegative(), max_days: z.number().int().nonnegative() }).nullable(),
  destination: z.union([
    z.object({ kind: z.literal('point'), name: z.string().nullable(), address: z.string().nullable() }),
    z.object({ kind: z.literal('door'), line1: z.string(), city: z.string(), region: z.string() }),
  ]),
  updated_at: z.string(),
})

export const baleParcelHandoverSchema = z.object({
  deadline: z.string().nullable(),
  collected_at_stall: z.boolean(),
  origin: z.object({ depot_name: z.string().nullable(), address: z.string().nullable(), region_id: z.string() }),
  origin_point: z.object({ node_id: z.string(), name: z.string().nullable(), address: z.string().nullable() }).nullable(),
  ready: z.boolean(),
  first_mile: z.object({ mode: z.literal('self_drop') }).nullable(),
  counter_receipt: z.object({
    waybill_number: z.string(),
    fare: moneySchema,
    paid_by: z.enum(['seller', 'collection_partner']),
  }).nullable(),  code: z.string().nullable().optional(),
  qr_value: z.string().nullable().optional(),
})

export const baleOrderParcelViewSchema = z.union([
  baleParcelBaseSchema.extend({ handover: baleParcelHandoverSchema }),
  // The buyer's view never has a handover: one that fails the shop's schema is not a buyer's view.
  baleParcelBaseSchema.extend({ handover: z.undefined().optional() }),
])