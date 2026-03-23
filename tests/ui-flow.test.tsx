import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import type { GeoNode } from '../src/types/geo'
import App from '../src/App'
import { CitySelectorModal } from '../src/components/CitySelector/CitySelector'
import { cloneGeoFixture } from './fixtures'

vi.mock('../src/hooks/useIsMobile', () => ({
  useIsMobile: vi.fn(),
}))

vi.mock('../src/api/geoApi', () => ({
  fetchGeoData: vi.fn(),
}))

vi.mock('../src/utils/cookies', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../src/utils/cookies')>()
  return {
    ...actual,
    getCityIdCookie: vi.fn(),
    setCityIdCookie: vi.fn(),
  }
})

import { useIsMobile } from '../src/hooks/useIsMobile'
import { fetchGeoData } from '../src/api/geoApi'
import { getCityIdCookie, setCityIdCookie } from '../src/utils/cookies'

describe('ui flow', () => {
  it('loads App state and updates city after modal selection', async () => {
    vi.mocked(fetchGeoData).mockResolvedValue(cloneGeoFixture())
    vi.mocked(getCityIdCookie).mockReturnValue(111)
    vi.mocked(useIsMobile).mockReturnValue(false)

    render(<App />)

    await waitFor(() => {
      expect(screen.getByText('Владивосток')).not.toBeNull()
    })

    fireEvent.click(screen.getByRole('button', { name: 'Выбрать город' }))
    
    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Дальневосточный ФО' })).toBeInTheDocument()
    })

    fireEvent.click(screen.getByRole('button', { name: 'Дальневосточный ФО' }))
    fireEvent.click(screen.getByRole('button', { name: 'Приморский край' }))

    await waitFor(() => {
      const vladButtons = screen.getAllByRole('button', { name: /Владивосток/i })
      expect(vladButtons.length).toBeLessThanOrEqual(2)
      expect(vladButtons.length).toBeGreaterThan(0)
    })

    const vladButtons = screen.getAllByRole('button', { name: /Владивосток/i })
    fireEvent.click(vladButtons[0])

    await waitFor(() => {
      expect(setCityIdCookie).toHaveBeenCalledWith(111)
    })
  })

  it('supports key desktop and mobile modal behavior', () => {
    const countries = cloneGeoFixture()
    const onSelect = vi.fn()
    const onClose = vi.fn()

    vi.mocked(useIsMobile).mockReturnValue(false)
    const { rerender, container } = render(
      <CitySelectorModal
        isOpen
        countries={countries}
        selectedNodeId={null}
        selectedNodeName={null}
        onSelect={onSelect}
        onClose={onClose}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Дальневосточный ФО' }))
    fireEvent.click(screen.getByRole('button', { name: 'Камчатский край' }))
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: 12 }))

    fireEvent.keyDown(window, { key: 'Escape' })
    expect(onClose).toHaveBeenCalled()

    vi.mocked(useIsMobile).mockReturnValue(true)
    onSelect.mockClear()
    rerender(
      <CitySelectorModal
        isOpen
        countries={countries}
        selectedNodeId={null}
        selectedNodeName={null}
        onSelect={onSelect}
        onClose={onClose}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Россия' }))
    const modal = container.querySelector('section')
    if (!modal) {
      throw new Error('Modal not found')
    }

    const touch = { clientX: 5, clientY: 10 } as Touch
    fireEvent.touchStart(modal, { changedTouches: [touch] })
    const endTouch = { clientX: 120, clientY: 12 } as Touch
    fireEvent.touchEnd(modal, { changedTouches: [endTouch] })

    fireEvent.change(screen.getByPlaceholderText('Название города'), { target: { value: 'влад' } })
    fireEvent.click(screen.getByRole('button', { name: /Владивосток/i }))

    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: 111 }))
  })

  it('renders null when modal is closed', () => {
    vi.mocked(useIsMobile).mockReturnValue(false)
    const { container } = render(
      <CitySelectorModal
        isOpen={false}
        countries={cloneGeoFixture()}
        selectedNodeId={null}
        selectedNodeName={null}
        onSelect={vi.fn()}
        onClose={vi.fn()}
      />,
    )

    expect(container.firstChild).toBeNull()
  })

  it('allows city selector modal prop types in tests', () => {
    const node: GeoNode = { id: 1, name: 'Тест', type: 'city' }
    expect(node.type).toBe('city')
  })
})
