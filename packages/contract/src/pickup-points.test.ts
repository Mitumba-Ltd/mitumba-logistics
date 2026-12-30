import { describe, expect, it } from 'vitest'
import { pickupPointsResponseSchema } from './pickup-points'

describe('pickupPointsResponseSchema', () => {
  const point = {
    id: 'xbus:p1', partner: 'xbus', partner_name: 'X Bus', node_id: 'p1', method: 'branch_collection', name: 'Stage', address: 'Road',
    latitude: 0.01, longitude: 0.01, opening_hours: 'Mon-Sat 08:00-18:00', distance_km: 1.6,
  }

  it('accepts a list with and without distances and hours', () => {
    expect(pickupPointsResponseSchema.parse({ data: [point, { ...point, id: 'xbus:p2', opening_hours: null, distance_km: null }], total: 2, market: 'XX', city_id: 'xcity' }).data).toHaveLength(2)
  })

  it('refuses a point off the map and a lowercase market', () => {
    expect(pickupPointsResponseSchema.safeParse({ data: [{ ...point, latitude: 91 }], total: 1, market: 'XX', city_id: 'x' }).success).toBe(false)
    expect(pickupPointsResponseSchema.safeParse({ data: [], total: 0, market: 'xx', city_id: 'x' }).success).toBe(false)
  })
})
