import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  DEFAULT_SCRUBBER_CONFIG,
  nudgeValue,
  offsetToValue,
  snapValue,
  valueToOffset,
  visibleTicks,
  type ScrubberConfig,
} from '../logic/scrubber'

type TickScrubberProps = {
  value: number
  onChange: (next: number) => void
  config?: ScrubberConfig
  label: string
  unitCode: string
  formatValue: (value: number) => string
}

const FALLBACK_VIEWPORT = 320

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

export default function TickScrubber({
  value,
  onChange,
  config = DEFAULT_SCRUBBER_CONFIG,
  label,
  unitCode,
  formatValue,
}: TickScrubberProps) {
  const trackRef = useRef<HTMLDivElement | null>(null)
  const [viewport, setViewport] = useState(FALLBACK_VIEWPORT)
  const [dragging, setDragging] = useState(false)
  const dragStartX = useRef(0)
  const dragStartValue = useRef(value)

  useIsomorphicLayoutEffect(() => {
    const node = trackRef.current
    if (node === null) {
      return
    }
    const measure = () => {
      const width = node.clientWidth
      if (width > 0) {
        setViewport(width)
      }
    }
    measure()
    if (typeof ResizeObserver === 'undefined') {
      return
    }
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const safeValue = snapValue(value, config)
  const ticks = visibleTicks(safeValue, viewport, config)
  const half = viewport / 2

  const commitFromOffset = useCallback(
    (offset: number) => {
      onChange(snapValue(offsetToValue(offset, config), config))
    },
    [config, onChange],
  )

  const onPointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      event.currentTarget.setPointerCapture(event.pointerId)
      dragStartX.current = event.clientX
      dragStartValue.current = snapValue(value, config)
      setDragging(true)
    },
    [config, value],
  )

  const onPointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!dragging) {
        return
      }
      const deltaPx = event.clientX - dragStartX.current
      const baseOffset = valueToOffset(dragStartValue.current, config)
      commitFromOffset(baseOffset - deltaPx)
    },
    [commitFromOffset, config, dragging],
  )

  const endDrag = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!dragging) {
        return
      }
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId)
      }
      setDragging(false)
    },
    [dragging],
  )

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      let handled = true
      if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
        onChange(nudgeValue(value, 1, config))
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
        onChange(nudgeValue(value, -1, config))
      } else if (event.key === 'PageUp') {
        onChange(nudgeValue(value, config.ticksPerMajor, config))
      } else if (event.key === 'PageDown') {
        onChange(nudgeValue(value, -config.ticksPerMajor, config))
      } else if (event.key === 'Home') {
        onChange(snapValue(config.minValue, config))
      } else if (event.key === 'End') {
        onChange(snapValue(config.maxValue, config))
      } else {
        handled = false
      }
      if (handled) {
        event.preventDefault()
      }
    },
    [config, onChange, value],
  )

  return (
    <div className="scrubber">
      <div
        ref={trackRef}
        className={dragging ? 'scrubber-track scrubber-track-dragging' : 'scrubber-track'}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={config.minValue}
        aria-valuemax={config.maxValue}
        aria-valuenow={safeValue}
        aria-valuetext={`${formatValue(safeValue)} ${unitCode}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
      >
        <div className="scrubber-tape" aria-hidden="true">
          {ticks.map((tick) => (
            <div
              key={tick.value}
              className={tick.major ? 'scrubber-tick scrubber-tick-major' : 'scrubber-tick'}
              style={{ transform: `translate3d(${tick.offset}px, 0, 0)` }}
            >
              {tick.major ? <span className="scrubber-tick-label num">{formatValue(tick.value)}</span> : null}
            </div>
          ))}
        </div>
        <div
          className="scrubber-index"
          aria-hidden="true"
          style={{ transform: `translate3d(${half}px, 0, 0)` }}
        />
      </div>
    </div>
  )
}
