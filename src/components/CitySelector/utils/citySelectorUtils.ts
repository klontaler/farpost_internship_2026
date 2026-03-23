import type { GeoNode } from '../../../types/geo'
import { getTopByCount, includesByName, sortByName } from '../../../utils/geo'

export interface MobileSearchRow {
  city: GeoNode
  regionName: string
}

export const boldCountThreshold = 30_000

export const getLetter = (name: string): string => name.trim().charAt(0).toLocaleUpperCase('ru')

export const getChildrenByType = (node: GeoNode | null, type: GeoNode['type']): GeoNode[] => {
  if (!node?.children?.length) {
    return []
  }

  return node.children.filter((child) => child.type === type)
}

export const getCities = (region: GeoNode | null, searchQuery: string): GeoNode[] => {
  const cities = getChildrenByType(region, 'city')
  if (!searchQuery) {
    return sortByName(cities)
  }

  return sortByName(cities.filter((city) => includesByName(city.name, searchQuery)))
}

export const getTopCities = (cities: GeoNode[]): GeoNode[] => getTopByCount(cities, 3)

export const hasMatchingCity = (node: GeoNode, searchQuery: string): boolean => {
  if (node.type === 'city') {
    return includesByName(node.name, searchQuery)
  }

  if (!node.children?.length) {
    return false
  }

  for (const child of node.children) {
    if (hasMatchingCity(child, searchQuery)) {
      return true
    }
  }

  return false
}

export const collectCitySearchRows = (country: GeoNode, searchQuery: string): MobileSearchRow[] => {
  const rows: MobileSearchRow[] = []

  const traverse = (node: GeoNode, regionName: string) => {
    const nextRegion = node.type === 'region' ? node.name : regionName

    if (node.type === 'city' && includesByName(node.name, searchQuery)) {
      rows.push({
        city: node,
        regionName: nextRegion,
      })
    }

    if (!node.children?.length) {
      return
    }

    for (const child of node.children) {
      traverse(child, nextRegion)
    }
  }

  traverse(country, '')

  return rows.sort((a, b) => a.city.name.localeCompare(b.city.name, 'ru'))
}

export const getCityRows = (cities: GeoNode[]): Array<{ city: GeoNode; letter: string }> => {
  return cities.map((city, index) => {
    const currentLetter = getLetter(city.name)
    const previousLetter = index > 0 ? getLetter(cities[index - 1].name) : ''

    return {
      city,
      letter: currentLetter === previousLetter ? '' : currentLetter,
    }
  })
}
