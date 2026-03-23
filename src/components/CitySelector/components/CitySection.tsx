import type { GeoNode } from '../../../types/geo'
import styles from '../CitySelector.module.css'
import { boldCountThreshold } from '../utils/citySelectorUtils'

interface CitySectionProps {
  hasRegion: boolean
  isMobile: boolean
  topCities: GeoNode[]
  cityRows: Array<{ city: GeoNode; letter: string }>
  selectedNodeId: number | null
  onSelect: (node: GeoNode) => void
}

export function CitySection({
  hasRegion,
  isMobile,
  topCities,
  cityRows,
  selectedNodeId,
  onSelect,
}: CitySectionProps) {
  if (!hasRegion) {
    return !isMobile ? <div/> : <p className={styles.noData}>Ничего не найдено</p>
  }

  return (
    <>
      <div>
        {topCities.map((city) => (
          <button
            key={city.id}
            type="button"
            className={`${styles.cityItemButton} ${
              city.id === selectedNodeId ? styles.itemButtonActive : ''
            } ${(city.count ?? 0) > boldCountThreshold ? styles.cityButtonBold : ''}`}
            onClick={() => onSelect(city)}
          >
            <span className={styles.cityLetter}></span>
            {city.name}
          </button>
        ))}
      </div>

      <hr className={styles.separator} />

      <ul className={styles.cityList}>
        {cityRows.map(({ city, letter }) => (
          <li key={city.id}>
            <button
              type="button"
              className={`${styles.cityItemButton} ${
                city.id === selectedNodeId ? styles.itemButtonActive : ''
              } ${(city.count ?? 0) > boldCountThreshold ? styles.cityButtonBold : ''}`}
              onClick={() => onSelect(city)}
            >
              <span className={styles.cityLetter}>{letter}</span>
              <span>{city.name}</span>
            </button>
          </li>
        ))}
      </ul>

      {cityRows.length === 0 && <p className={styles.noData}>Ничего не найдено</p>}
    </>
  )
}
