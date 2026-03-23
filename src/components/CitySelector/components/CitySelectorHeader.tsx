import styles from './CitySelectorHeader.module.css'
import SearchIcon from '../../../assets/searchIcon.svg'

interface CitySelectorHeaderProps {
  isMobile: boolean
  selectedNodeName: string | null
  searchQuery: string
  onSearchChange: (value: string) => void
  onClearSearch: () => void
  onClose: () => void
}

export function CitySelectorHeader({
  isMobile,
  selectedNodeName,
  searchQuery,
  onSearchChange,
  onClearSearch,
  onClose,
}: CitySelectorHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.headerTop}>
        <h2 className={styles.title}>Выбор города</h2>
        {isMobile && <button type="button" className={styles.closeButton} onClick={onClose}>
          ×
        </button>}
      </div>

      <label className={styles.searchLabel}>
        <img className={styles.searchIcon} src={SearchIcon}></img>
        <input
          type="text"
          placeholder="Название города"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value.trimStart())}
          className={styles.searchInput}
        />

        {searchQuery && (
          <button
            type="button"
            className={styles.clearSearchButton}
            onClick={onClearSearch}
          >
            ×
          </button>
        )}
      </label>

      {isMobile && <p className={styles.currentCityText}>сейчас, {selectedNodeName ?? 'город не выбран'}</p>}
    </header>
  )
}
