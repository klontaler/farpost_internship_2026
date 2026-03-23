import type { GeoNode } from '../../../types/geo'
import styles from '../CitySelector.module.css'
import type { MobileSearchRow } from '../utils/citySelectorUtils'
import { CitySection } from './CitySection'
import { MobileSearchList } from './MobileSearchList'
import { NodeListColumn } from './NodeListColumn'
import BackIcon from '../../../assets/backIcon.svg'

interface MobileContentProps {
  countries: GeoNode[]
  districts: GeoNode[]
  regions: GeoNode[]
  mobileLevel: number
  searchQuery: string
  mobileSearchRows: MobileSearchRow[]
  topCities: GeoNode[]
  cityRows: Array<{ city: GeoNode; letter: string }>
  selectedNodeId: number | null
  hasRegion: boolean
  activeCountryId: number | null
  activeDistrictId: number | null
  activeRegionId: number | null
  onCountryClick: (node: GeoNode) => void
  onDistrictClick: (node: GeoNode) => void
  onRegionClick: (node: GeoNode) => void
  onCityClick: (node: GeoNode) => void
  onBack: () => void
}

export function MobileContent({
  countries,
  districts,
  regions,
  mobileLevel,
  searchQuery,
  mobileSearchRows,
  topCities,
  cityRows,
  selectedNodeId,
  hasRegion,
  activeCountryId,
  activeDistrictId,
  activeRegionId,
  onCountryClick,
  onDistrictClick,
  onRegionClick,
  onCityClick,
  onBack,
}: MobileContentProps) {
  const showBack = mobileLevel > 0 && !searchQuery

  return (
    <div className={styles.mobileBody}>
      {searchQuery ? (
        <MobileSearchList
          rows={mobileSearchRows}
          onSelect={(row) => onCityClick(row.city)}
        />
      ) : (
        <>
          {showBack && (
            <button type="button" className={styles.backButton} onClick={onBack}>
              <img src={BackIcon}></img>
              Назад
            </button>
          )}

          {mobileLevel === 0 && (
            <NodeListColumn nodes={countries} activeId={activeCountryId} onClick={onCountryClick} />
          )}
          {mobileLevel === 1 && (
            <NodeListColumn nodes={districts} activeId={activeDistrictId} onClick={onDistrictClick} />
          )}
          {mobileLevel === 2 && (
            <NodeListColumn nodes={regions} activeId={activeRegionId} onClick={onRegionClick} />
          )}
          {mobileLevel === 3 && (
            <div className={styles.column}>
              <CitySection
                hasRegion={hasRegion}
                isMobile
                topCities={topCities}
                cityRows={cityRows}
                selectedNodeId={selectedNodeId}
                onSelect={onCityClick}
              />
            </div>
          )}
        </>
      )}
    </div>
  )
}
