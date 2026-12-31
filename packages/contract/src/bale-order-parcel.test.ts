import { describe, expect, it } from 'vitest'
import { baleOrderParcelViewSchema, isBuyerBaleParcelView, isShopBaleParcelView, type BaleOrderParcelView, type BuyerParcelView, type ShopParcelView } from './bale-order-parcel'

const base = {
  version: 1,
  order_kind: 'bale',
  parcel_id: 'pcl_1',
  order_id: 'bo_1',
  status: 'awaiting_dropoff',
  method: 'doorstep',
  carrier: 'pickup_mtaani',
  carrier_name: 'Pickup Mtaani',
  tier: 'api',
  pieces: 3,
  weight_kg: 120.5,
  tracking: { tracking_number: null, tracking_url: null, tracking_website: null },
  eta: { min_days: 1, max_days: 3 },
  destination: { kind: 'door', line1: '12 Moi Ave', city: 'Nairobi', region: 'Nairobi' },
  updated_at: '2026-12-12T08:00:00.000Z',
}

const shop = {
  ...base,
  handover: {
    deadline: '2026-12-14T08:00:00.000Z',
    collected_at_stall: true,
    origin: { depot_name: 'Gikomba depot', address: 'Gikomba', region_id: 'ke-nairobi' },
    origin_point: null,
    ready: false,
    first_mile: null,
    counter_receipt: { waybill_number: 'WB-1', fare: { currency: 'KES', minor_units: 90_000 }, paid_by: 'seller' },
    code: null,
    qr_value: null,
  },
}

describe('baleOrderParcelViewSchema', () => {
  it("accepts the shop's view, with its handover", () => {
    const parsed = baleOrderParcelViewSchema.parse(shop) as BaleOrderParcelView
    expect(isShopBaleParcelView(parsed)).toBe(true)
  })

  it("accepts the buyer's view of a door and of a point, without a handover", () => {
    const parsed = baleOrderParcelViewSchema.parse(base) as BaleOrderParcelView
    expect(isShopBaleParcelView(parsed)).toBe(false)
    const point = { ...base, destination: { kind: 'point', name: 'Kisumu Central', address: null } }
    expect(baleOrderParcelViewSchema.safeParse(point).success).toBe(true)
  })

  it("tells a bale shop view from a retail shop view, which names no order kind", () => {
    const retail = {
      ...shop,
      order_kind: undefined,
      handover: { deadline: null, collected_at_stall: true, origin_point: null, ready: false, first_mile: null, counter_receipt: null },
    }
    delete (retail as { order_kind?: string }).order_kind
    expect(isShopBaleParcelView(shop as unknown as ShopParcelView)).toBe(true)
    expect(isShopBaleParcelView(retail as unknown as ShopParcelView)).toBe(false)
    expect(isShopBaleParcelView(base as unknown as ShopParcelView)).toBe(false)
  })

  it("tells a bale buyer view from a retail buyer view, which names no order kind", () => {
    const retail = { ...base }
    delete (retail as { order_kind?: string }).order_kind
    expect(isBuyerBaleParcelView(base as unknown as BuyerParcelView)).toBe(true)
    expect(isBuyerBaleParcelView(baleOrderParcelViewSchema.parse(base) as BuyerParcelView)).toBe(true)
    expect(isBuyerBaleParcelView(retail as unknown as BuyerParcelView)).toBe(false)
  })
  it('accepts a shop point handover with its first mile and origin point', () => {
    const handover = { ...shop.handover, collected_at_stall: false, origin_point: { node_id: 'n1', name: 'Railways', address: null }, first_mile: { mode: 'self_drop' } }
    expect(baleOrderParcelViewSchema.safeParse({ ...shop, handover }).success).toBe(true)
  })

  it('refuses another version, a retail view, or deliver for me', () => {
    expect(baleOrderParcelViewSchema.safeParse({ ...base, version: 2 }).success).toBe(false)
    expect(baleOrderParcelViewSchema.safeParse({ ...base, order_kind: 'retail' }).success).toBe(false)
    const handover = { ...shop.handover, first_mile: { mode: 'deliver_for_me' } }
    expect(baleOrderParcelViewSchema.safeParse({ ...shop, handover }).success).toBe(false)
  })
})