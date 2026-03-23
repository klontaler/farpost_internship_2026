import { describe, expect, it, vi } from 'vitest'
import { fetchGeoData } from '../src/api/geoApi'
import {
  findNodeByIdInForest,
  findPathByIdInForest,
  getTopByCount,
  includesByName,
  isTerminalNode,
  sortByName,
} from '../src/utils/geo'
import { getCityIdCookie, removeCityIdCookie, setCityIdCookie } from '../src/utils/cookies'
import {
  collectCitySearchRows,
  getChildrenByType,
  getCities,
  getCityRows,
  hasMatchingCity,
} from '../src/components/CitySelector/utils/citySelectorUtils'
import { cloneGeoFixture } from './fixtures'

const clearCookies = () => {
  document.cookie
    .split(';')
    .map((part) => part.trim().split('=')[0])
    .filter(Boolean)
    .forEach((name) => {
      document.cookie = `${name}=;path=/;max-age=0`
    })
}

describe('core utils', () => {
  it('handles tree helpers and sorting', () => {
    const fixture = cloneGeoFixture()

    expect(findNodeByIdInForest(fixture, 111)?.name).toBe('Владивосток')
    expect(findPathByIdInForest(fixture, 112).map((item) => item.id)).toEqual([1, 10, 11, 112])
    expect(findNodeByIdInForest(fixture, 9999)).toBeNull()
    expect(findPathByIdInForest(fixture, 9999)).toEqual([])

    expect(isTerminalNode({ id: 9, name: 'x', type: 'city' })).toBe(true)
    expect(isTerminalNode(fixture[0])).toBe(false)

    expect(sortByName([
      { id: 1, name: 'Ялта', type: 'city' },
      { id: 2, name: 'Абаза', type: 'city' },
    ]).map((item) => item.name)).toEqual(['Абаза', 'Ялта'])

    expect(getTopByCount([
      { id: 1, name: 'Б', type: 'city', count: 100 },
      { id: 2, name: 'А', type: 'city', count: 100 },
      { id: 3, name: 'В', type: 'city', count: 10 },
    ], 2).map((item) => item.id)).toEqual([2, 1])

    expect(includesByName('Новосибирск', 'нов')).toBe(true)
    expect(includesByName('Москва', 'питер')).toBe(false)
  })

  it('handles cookies safely', () => {
    clearCookies()
    expect(getCityIdCookie()).toBeNull()

    setCityIdCookie(123)
    expect(getCityIdCookie()).toBe(123)

    document.cookie = 'cityId=abc'
    expect(getCityIdCookie()).toBeNull()

    removeCityIdCookie()
    expect(getCityIdCookie()).toBeNull()
  })

  it('handles city selector helper logic', () => {
    const fixture = cloneGeoFixture()
    const country = fixture[0]
    const district = country.children?.[0]
    const region = district?.children?.[0]
    if (!district || !region) {
      throw new Error('Fixture is invalid')
    }

    expect(getChildrenByType(country, 'federal_district')).toHaveLength(1)
    expect(getChildrenByType(region, 'city')).toHaveLength(3)
    expect(getChildrenByType(null, 'city')).toEqual([])

    const cities = getCities(region, '')
    expect(cities.map((city) => city.name)).toEqual(['Артем', 'Владивосток', 'Уссурийск'])
    expect(getCities(region, 'сур').map((city) => city.id)).toEqual([113])

    expect(hasMatchingCity(district, 'влад')).toBe(true)
    expect(hasMatchingCity(district, 'zzz')).toBe(false)

    expect(collectCitySearchRows(country, 'ск').map((row) => row.city.name)).toEqual(['Уссурийск'])
    expect(getCityRows(cities).map((row) => row.letter)).toEqual(['А', 'В', 'У'])
  })

  it('fetches deep-copied geo payload asynchronously', async () => {
    vi.useFakeTimers()

    const firstPromise = fetchGeoData()
    const secondPromise = fetchGeoData()

    await vi.advanceTimersByTimeAsync(200)

    const first = await firstPromise
    const second = await secondPromise

    expect(first).not.toBe(second)
    first[0].name = 'Changed'
    expect(second[0].name).not.toBe('Changed')

    vi.useRealTimers()
  })
})
