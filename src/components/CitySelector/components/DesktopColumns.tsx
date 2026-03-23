import type { GeoNode } from '../../../types/geo'
import styles from '../CitySelector.module.css'
import { CitySection } from './CitySection'
import { NodeListColumn } from './NodeListColumn'

interface DesktopColumnsProps {
  districts: GeoNode[]
  regions: GeoNode[]
  topCities: GeoNode[]
  cityRows: Array<{ city: GeoNode; letter: string }>
  selectedNodeId: number | null
  hasRegion: boolean
  onDistrictClick: (node: GeoNode) => void
  onRegionClick: (node: GeoNode) => void
  onCityClick: (node: GeoNode) => void
  activeDistrictId: number | null
  activeRegionId: number | null
}

export function DesktopColumns({
  districts,
  regions,
  topCities,
  cityRows,
  selectedNodeId,
  hasRegion,
  onDistrictClick,
  onRegionClick,
  onCityClick,
  activeDistrictId,
  activeRegionId,
}: DesktopColumnsProps) {
  return (
    <div className={styles.columns}>
      <NodeListColumn nodes={districts} activeId={activeDistrictId} onClick={onDistrictClick} />
      <NodeListColumn nodes={regions} activeId={activeRegionId} onClick={onRegionClick} />
      <div className={styles.column}>
        <CitySection
          hasRegion={hasRegion}
          isMobile={false}
          topCities={topCities}
          cityRows={cityRows}
          selectedNodeId={selectedNodeId}
          onSelect={onCityClick}
        />
      </div>
    </div>
  )
}
