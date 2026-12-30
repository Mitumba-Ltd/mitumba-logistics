import { z } from 'zod'
import { fulfilmentMethodSchema, type FulfilmentMethod } from './market'

/**
 * A place in one city where a buyer can collect a parcel: a neighbourhood agent, a partner's office or station.
 * The same points checkout offers as pickup options, so one chosen here is also an option there (`node_id`).
 * `partner` and `partner_name` are observable metadata, never a client branch.
 */
export interface PickupPoint {
  /** Stable: `<partner>:<node_id>`. */
  id: string
  partner: string
  partner_name: string
  node_id: string
  /** The collection method this point serves: `pickup_point` (an agent) or `branch_collection` (an office or station). */
  method: FulfilmentMethod
  name: string
  address: string
  latitude: number
  longitude: number
  /** As the partner gives it, e.g. `Mon-Sat 08:00-18:00`. */
  opening_hours: string | null
  /** Kilometres from the area sent, to one decimal; null when no area was sent. */
  distance_km: number | null
}

export const pickupPointSchema = z.object({
  id: z.string().min(1),
  partner: z.string().min(1),
  partner_name: z.string().min(1),
  node_id: z.string().min(1),
  method: fulfilmentMethodSchema,
  name: z.string().min(1),
  address: z.string(),
  latitude: z.number().gte(-90).lte(90),
  longitude: z.number().gte(-180).lte(180),
  opening_hours: z.string().nullable(),
  distance_km: z.number().nonnegative().nullable(),
})

/**
 * Which points to list. `near` is the buyer's area (for example the centre of the area they typed): it only sorts the
 * list and fills `distance_km`. The backend does not store it and does not pass it to a partner.
 */
export interface PickupPointsQuery {
  /** ISO 3166-1 alpha-2, e.g. from `getMarkets`. */
  market: string
  /** A city id of that market. */
  city: string
  near?: { latitude: number; longitude: number }
  /** 1 to 50, default 20. */
  limit?: number
}

export interface PickupPointsResponse {
  /** Nearest first with `near`, by name without it. */
  data: PickupPoint[]
  /** How many points the city has, before `limit`. */
  total: number
  market: string
  city_id: string
}

export const pickupPointsResponseSchema = z.object({
  data: z.array(pickupPointSchema),
  total: z.number().int().nonnegative(),
  market: z.string().regex(/^[A-Z]{2}$/),
  city_id: z.string().min(1),
})
