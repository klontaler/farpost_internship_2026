import geoData from './geo.json'
import type { GeoNode } from '../types/geo'

const API_DELAY_MS = 200

const copyNode = <T,>(value: T): T => JSON.parse(JSON.stringify(value)) as T

export const fetchGeoData = async (): Promise<GeoNode[]> => {
  const countries = geoData as GeoNode[]

  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(copyNode(countries))
    }, API_DELAY_MS)
  })
}