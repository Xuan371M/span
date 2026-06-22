import { formatValue } from '../logic/convert'
import { findUnit } from '../logic/units'
import {
  CONVERT_ACTIVE_TAG,
  CONVERT_CHANGE_CATEGORY,
  CONVERT_EMPTY,
  CONVERT_FROM_LABEL,
  CONVERT_RESULTS_LABEL,
  CONVERT_SCRUBBER_LABEL,
  CONVERT_VALUE_LABEL,
  CONVERT_VALUE_PLACEHOLDER,
} from '../copy'
import { type ConverterState } from '../state/useConverter'
import TickScrubber from '../components/TickScrubber'
import AdSlot from '../components/AdSlot'

type ConverterScreenProps = {
  converter: ConverterState
  onChangeCategory: () => void
  onRemoveAds: () => void
}

function scrubberText(value: number): string {
  if (!Number.isFinite(value)) {
    return '0'
  }
  return String(value)
}

export default function ConverterScreen({ converter, onChangeCategory, onRemoveAds }: ConverterScreenProps) {
  const { category, fromUnit, value, numericValue, results, precision, unlocked, setValue, setFromUnit } =
    converter
  const activeUnit = findUnit(category, fromUnit)
  const fromName = activeUnit !== null ? activeUnit.name : fromUnit
  const isEmpty = value.trim() === ''
  const scrubberValue = Number.isFinite(numericValue) ? numericValue : 0

  return (
    <section className="screen convert-screen">
      <button type="button" className="category-pill" onClick={onChangeCategory}>
        <span className="category-pill-name">{category.name}</span>
        <span className="category-pill-action">{CONVERT_CHANGE_CATEGORY}</span>
      </button>

      <div className="value-field">
        <span className="section-label">{CONVERT_VALUE_LABEL}</span>
        <div className="value-entry">
          <input
            className="value-input num"
            type="text"
            inputMode="decimal"
            value={value}
            placeholder={CONVERT_VALUE_PLACEHOLDER}
            aria-label={CONVERT_VALUE_LABEL}
            onChange={(event) => setValue(event.target.value)}
          />
          <span className="value-unit">
            <span className="value-unit-from">{CONVERT_FROM_LABEL}</span>
            <span className="value-unit-code">{fromUnit}</span>
          </span>
        </div>
        <span className="value-from-name">{fromName}</span>
        <TickScrubber
          value={scrubberValue}
          onChange={(next) => setValue(scrubberText(next))}
          label={CONVERT_SCRUBBER_LABEL}
          unitCode={fromUnit}
          formatValue={(tickValue) => formatValue(tickValue, 1)}
        />
      </div>

      <div className="results-block">
        <span className="section-label">{CONVERT_RESULTS_LABEL}</span>
        {isEmpty ? <p className="screen-empty">{CONVERT_EMPTY}</p> : null}
        <ul className="results-list">
          {results.map((result) => {
            const active = result.code === fromUnit
            return (
              <li key={result.code}>
                <button
                  type="button"
                  className={active ? 'result-row result-row-active' : 'result-row'}
                  aria-pressed={active}
                  onClick={() => setFromUnit(result.code)}
                >
                  <span className="result-label">
                    <span className="result-code">{result.code}</span>
                    <span className="result-name">{result.name}</span>
                  </span>
                  <span className="result-value-wrap">
                    {active ? <span className="result-tag">{CONVERT_ACTIVE_TAG}</span> : null}
                    <span className="result-value num">{formatValue(result.value, precision)}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <AdSlot unlocked={unlocked} onRemoveAds={onRemoveAds} />
    </section>
  )
}
