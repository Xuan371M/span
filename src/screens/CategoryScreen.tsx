import { useMemo, useState } from 'react'
import {
  CATEGORY_ACTIVE_TAG,
  CATEGORY_EMPTY,
  CATEGORY_RESULTS_LABEL,
  CATEGORY_SEARCH_LABEL,
  CATEGORY_SEARCH_PLACEHOLDER,
  CATEGORY_TITLE,
  CATEGORY_UNIT_COUNT,
} from '../copy'
import { type ConverterState } from '../state/useConverter'

type CategoryScreenProps = {
  converter: ConverterState
  onSelect: () => void
}

export default function CategoryScreen({ converter, onSelect }: CategoryScreenProps) {
  const { categories, category, setCategory } = converter
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (needle === '') {
      return categories
    }
    return categories.filter((item) => item.name.toLowerCase().includes(needle))
  }, [categories, query])

  function handleSelect(id: string) {
    setCategory(id)
    onSelect()
  }

  return (
    <section className="screen category-screen">
      <h2 className="screen-title">{CATEGORY_TITLE}</h2>

      <label className="category-search">
        <span className="section-label">{CATEGORY_SEARCH_LABEL}</span>
        <input
          className="category-search-input"
          type="text"
          value={query}
          placeholder={CATEGORY_SEARCH_PLACEHOLDER}
          aria-label={CATEGORY_SEARCH_LABEL}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>

      <span className="section-label">{CATEGORY_RESULTS_LABEL}</span>
      {results.length === 0 ? (
        <p className="screen-empty">{CATEGORY_EMPTY}</p>
      ) : (
        <ul className="category-list">
          {results.map((item) => {
            const active = item.id === category.id
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={active ? 'category-row category-row-active' : 'category-row'}
                  aria-pressed={active}
                  onClick={() => handleSelect(item.id)}
                >
                  <span className="category-row-name">{item.name}</span>
                  <span className="category-row-meta">
                    {active ? <span className="category-tag">{CATEGORY_ACTIVE_TAG}</span> : null}
                    <span className="category-count num">
                      {item.units.length} {CATEGORY_UNIT_COUNT}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
