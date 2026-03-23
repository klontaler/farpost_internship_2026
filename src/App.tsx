import { useEffect, useState } from 'react'
import { fetchGeoData } from './api/geoApi'
import { CitySelectorModal } from './components/CitySelector/CitySelector'
import type { GeoNode } from './types/geo'
import { getCityIdCookie } from './utils/cookies'
import { findNodeByIdInForest } from './utils/geo'
import styles from './App.module.css'

function App() {
  const [isModalOpen, setModalOpen] = useState(false)
  const [countries, setCountries] = useState<GeoNode[]>([])
  const [selectedNode, setSelectedNode] = useState<GeoNode | null>(null)

  useEffect(() => {
    const loadGeo = async () => {
      const loadedCountries = await fetchGeoData()
      setCountries(loadedCountries)

      const cityId = getCityIdCookie()
      if (cityId === null) {
        setSelectedNode(null)
        return
      }

      const node = findNodeByIdInForest(loadedCountries, cityId)
      setSelectedNode(node)
    }

    void loadGeo()
  }, [])

  return (
    <main className={styles.page}>
      <div className={styles.triggerRow}>
        <button
          type="button"
          className={styles.triggerButton}
          onClick={() => setModalOpen(true)}
        >
          Выбрать город
        </button>
        <span className={styles.selectedCityText}>
          {selectedNode?.name ?? 'Город не выбран'}
        </span>
      </div>

      {countries.length > 0 && isModalOpen && (
        <CitySelectorModal
          isOpen
          countries={countries}
          selectedNodeId={selectedNode?.id ?? null}
          selectedNodeName={selectedNode?.name ?? null}
          onClose={() => setModalOpen(false)}
          onSelect={(node) => {
            setSelectedNode(node)
            setModalOpen(false)
          }}
        />
      )}
    </main>
  )
}

export default App
