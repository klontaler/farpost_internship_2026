import type { GeoNode } from '../../../types/geo'
import styles from '../CitySelector.module.css'
import MoreIcon from '../../../assets/moreIcon.svg'
import { isTerminalNode } from '../../../utils/geo'
import { useIsMobile } from '../../../hooks/useIsMobile'

interface NodeListColumnProps {
  nodes: GeoNode[]
  activeId: number | null
  onClick: (node: GeoNode) => void
}

export function NodeListColumn({ nodes, activeId, onClick }: NodeListColumnProps) {
  const isMobile = useIsMobile()

  return (
    <ul className={styles.column}>
      {nodes.map((node) => (
        <li key={node.id}>
          <button
            type="button"
            className={`${styles.itemButton} ${node.id === activeId ? styles.itemButtonActive : ''}`}
            onClick={() => onClick(node)}
          >
            {node.name}
            {!isTerminalNode(node) && !isMobile && activeId == node.id && <img className={styles.moreIcon} src={MoreIcon}></img>}
          </button>
        </li>
      ))}
    </ul>
  )
}
