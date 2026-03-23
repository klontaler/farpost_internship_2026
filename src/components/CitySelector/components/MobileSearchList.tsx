import styles from '../CitySelector.module.css'
import type { MobileSearchRow } from '../utils/citySelectorUtils'

interface MobileSearchListProps {
  rows: MobileSearchRow[]
  onSelect: (row: MobileSearchRow) => void
}

export function MobileSearchList({ rows, onSelect }: MobileSearchListProps) {
  return (
    <ul className={styles.mobileSearchList}>
      {rows.map((row) => (
        <li key={row.city.id}>
          <button
            type="button"
            className={styles.mobileSearchItemButton}
            onClick={() => onSelect(row)}
          >
            <span className={styles.mobileSearchCity}>{row.city.name}</span>
            <span className={styles.mobileSearchRegion}>{row.regionName}</span>
          </button>
        </li>
      ))}
      {rows.length === 0 && <li className={styles.noData}>Ничего не найдено</li>}
    </ul>
  )
}
