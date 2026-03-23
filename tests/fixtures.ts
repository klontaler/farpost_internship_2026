import type { GeoNode } from '../src/types/geo'

export const geoFixture: GeoNode[] = [
  {
    id: 1,
    name: 'Россия',
    type: 'country',
    children: [
      {
        id: 10,
        name: 'Дальневосточный ФО',
        type: 'federal_district',
        children: [
          {
            id: 11,
            name: 'Приморский край',
            type: 'region',
            children: [
              { id: 111, name: 'Владивосток', type: 'city', count: 60000 },
              { id: 112, name: 'Артем', type: 'city', count: 20000 },
              { id: 113, name: 'Уссурийск', type: 'city', count: 35000 },
            ],
          },
          {
            id: 12,
            name: 'Камчатский край',
            type: 'region',
            children: [],
          },
        ],
      },
    ],
  },
]

export const cloneGeoFixture = (): GeoNode[] => JSON.parse(JSON.stringify(geoFixture)) as GeoNode[]
