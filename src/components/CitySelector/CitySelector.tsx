import { useEffect, useMemo, useState } from 'react'
import type { GeoNode } from '../../types/geo'
import { setCityIdCookie } from '../../utils/cookies'
import { findPathByIdInForest, isTerminalNode } from '../../utils/geo'
import styles from './CitySelector.module.css'
import { CitySelectorHeader } from './components/CitySelectorHeader'
import { DesktopColumns } from './components/DesktopColumns'
import { MobileContent } from './components/MobileContent'
import { useIsMobile } from '../../hooks/useIsMobile'
import { useSwipeBack } from '../../hooks/useSwipeBack'
import {
  collectCitySearchRows,
  getChildrenByType,
  getCities,
  getCityRows,
  getTopCities,
  hasMatchingCity,
} from './utils/citySelectorUtils'

interface CitySelectorModalProps {
  isOpen: boolean
  countries: GeoNode[]
  selectedNodeId: number | null
  selectedNodeName: string | null
  onSelect: (node: GeoNode) => void
  onClose: () => void
}

export function CitySelectorModal({
  isOpen,
  countries,
  selectedNodeId,
  selectedNodeName,
  onSelect,
  onClose,
}: CitySelectorModalProps) {
  const selectedPath = selectedNodeId !== null ? findPathByIdInForest(countries, selectedNodeId) : []
  const defaultCountry = countries.find((country) => country.name === 'Россия') ?? countries[0] ?? null
  const initialCountry = selectedPath.find((node) => node.type === 'country') ?? defaultCountry
  const initialDistrict = selectedPath.find((node) => node.type === 'federal_district')
  const initialRegion = selectedPath.find((node) => node.type === 'region')

  const [searchQuery, setSearchQuery] = useState('')
  const [mobileLevel, setMobileLevel] = useState(0)
  const [activeCountryId, setActiveCountryId] = useState<number | null>(initialCountry?.id ?? null)
  const [activeDistrictId, setActiveDistrictId] = useState<number | null>(initialDistrict?.id ?? null)
  const [activeRegionId, setActiveRegionId] = useState<number | null>(initialRegion?.id ?? null)

  const isMobile = useIsMobile()

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleEsc)

    return () => {
      window.removeEventListener('keydown', handleEsc)
    }
  }, [onClose])

  const activeCountry = useMemo(
    () => countries.find((country) => country.id === activeCountryId) ?? null,
    [countries, activeCountryId],
  )

  const districts = useMemo(() => {
    const source = getChildrenByType(activeCountry, 'federal_district')
    if (!searchQuery || isMobile) {
      return source
    }

    return source.filter((district) => hasMatchingCity(district, searchQuery))
  }, [activeCountry, isMobile, searchQuery])

  const effectiveDistrictId = districts.some((district) => district.id === activeDistrictId) ? activeDistrictId : null
  const activeDistrict = districts.find((district) => district.id === effectiveDistrictId) ?? null

  const regions = useMemo(() => {
    const source = getChildrenByType(activeDistrict, 'region')
    if (!searchQuery || isMobile) {
      return source
    }

    return source.filter((region) => hasMatchingCity(region, searchQuery))
  }, [activeDistrict, isMobile, searchQuery])

  const effectiveRegionId = regions.some((region) => region.id === activeRegionId) ? activeRegionId : null
  const activeRegion = regions.find((region) => region.id === effectiveRegionId) ?? null

  const cities = useMemo(() => getCities(activeRegion, searchQuery), [activeRegion, searchQuery])
  const topCities = useMemo(() => getTopCities(cities), [cities])
  const cityRows = useMemo(() => getCityRows(cities), [cities])
  const mobileSearchRows = useMemo(() => {
    if (!isMobile || !searchQuery || !activeCountry) {
      return []
    }

    return collectCitySearchRows(activeCountry, searchQuery)
  }, [activeCountry, isMobile, searchQuery])

  const selectAndClose = (node: GeoNode) => {
    setCityIdCookie(node.id)
    onSelect(node)
  }

  const handleCountryClick = (country: GeoNode) => {
    if (country.id === activeCountryId) {
      if (isMobile && !isTerminalNode(country)) {
        setMobileLevel(1)
      }
      return
    }

    if (isTerminalNode(country)) {
      selectAndClose(country)
      return
    }

    setActiveCountryId(country.id)
    setActiveDistrictId(null)
    setActiveRegionId(null)
    if (isMobile) {
      setMobileLevel(1)
    }
  }

  const handleDistrictClick = (district: GeoNode) => {
    if (district.id === activeDistrictId) {
      if (isMobile && !isTerminalNode(district)) {
        setMobileLevel(2)
      }
      return
    }

    if (isTerminalNode(district)) {
      selectAndClose(district)
      return
    }

    setActiveDistrictId(district.id)
    setActiveRegionId(null)
    if (isMobile) {
      setMobileLevel(2)
    }
  }

  const handleRegionClick = (region: GeoNode) => {
    if (region.id === activeRegionId) {
      if (isMobile && !isTerminalNode(region)) {
        setMobileLevel(3)
      }

      return
    }

    if (isTerminalNode(region)) {
      selectAndClose(region)
      return
    }

    setActiveRegionId(region.id)
    if (isMobile) {
      setMobileLevel(3)
    }
  }

  const handleBack = () => {
    if (searchQuery) {
      setSearchQuery('')
      return
    }

    setMobileLevel((level) => Math.max(0, level - 1))
  }

  const handleGestureBack = () => {
    if (!isMobile) {
      return
    }

    if (searchQuery) {
      setSearchQuery('')
      return
    }

    setMobileLevel((level) => {
      if (level <= 0) {
        onClose()
        return 0
      }

      return level - 1
    })
  }

  const swipeHandlers = useSwipeBack({
    enabled: isMobile,
    onBack: handleGestureBack,
  })

  if (!isOpen) {
    return null
  }

  return (
    <div className={styles.overlay} onMouseDown={onClose}>
      <section
        className={styles.modal}
        onMouseDown={(event) => event.stopPropagation()}
        onTouchStart={swipeHandlers.onTouchStart}
        onTouchEnd={swipeHandlers.onTouchEnd}
      >
        <CitySelectorHeader
          isMobile={isMobile}
          selectedNodeName={selectedNodeName}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onClearSearch={() => setSearchQuery('')}
          onClose={onClose}
        />

        {isMobile ? (
          <MobileContent
            countries={countries}
            districts={districts}
            regions={regions}
            mobileLevel={mobileLevel}
            searchQuery={searchQuery}
            mobileSearchRows={mobileSearchRows}
            topCities={topCities}
            cityRows={cityRows}
            selectedNodeId={selectedNodeId}
            hasRegion={Boolean(activeRegion)}
            activeCountryId={activeCountryId}
            activeDistrictId={effectiveDistrictId}
            activeRegionId={effectiveRegionId}
            onCountryClick={handleCountryClick}
            onDistrictClick={handleDistrictClick}
            onRegionClick={handleRegionClick}
            onCityClick={selectAndClose}
            onBack={handleBack}
          />
        ) : (
          <DesktopColumns
            districts={districts}
            regions={regions}
            topCities={topCities}
            cityRows={cityRows}
            selectedNodeId={selectedNodeId}
            hasRegion={Boolean(activeRegion)}
            onDistrictClick={handleDistrictClick}
            onRegionClick={handleRegionClick}
            onCityClick={selectAndClose}
            activeDistrictId={effectiveDistrictId}
            activeRegionId={effectiveRegionId}
          />
        )}
      </section>
    </div>
  )
}
