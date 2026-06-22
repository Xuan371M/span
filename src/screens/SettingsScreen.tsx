import { useState } from 'react'
import { MAX_PRECISION, MIN_PRECISION } from '../logic/types'
import {
  ABOUT_BODY,
  APP_VERSION,
  PLUS_BENEFIT_ADS,
  PLUS_BENEFIT_ONCE,
  PLUS_BODY,
  PLUS_DONE_BODY,
  PLUS_DONE_TITLE,
  PLUS_RESTORE,
  PLUS_SECTION_LABEL,
  PLUS_UNAVAILABLE,
  PLUS_UNLOCK,
  SETTINGS_ABOUT_LABEL,
  SETTINGS_PRECISION_BODY,
  SETTINGS_PRECISION_DECREASE,
  SETTINGS_PRECISION_INCREASE,
  SETTINGS_PRECISION_LABEL,
  SETTINGS_TITLE,
  SETTINGS_VERSION_LABEL,
} from '../copy'
import { type ConverterState } from '../state/useConverter'

type SettingsScreenProps = {
  converter: ConverterState
}

export default function SettingsScreen({ converter }: SettingsScreenProps) {
  const { precision, setPrecision, unlocked, unlockPlus, restorePurchase } = converter
  const [plusMessage, setPlusMessage] = useState('')

  function handleUnlock() {
    setPlusMessage('')
    void unlockPlus().then((result) => {
      if (result !== 'granted') {
        setPlusMessage(PLUS_UNAVAILABLE)
      }
    })
  }

  function handleRestore() {
    setPlusMessage('')
    void restorePurchase().then((result) => {
      if (result !== 'granted') {
        setPlusMessage(PLUS_UNAVAILABLE)
      }
    })
  }

  function decrease() {
    if (precision > MIN_PRECISION) {
      setPrecision(precision - 1)
    }
  }

  function increase() {
    if (precision < MAX_PRECISION) {
      setPrecision(precision + 1)
    }
  }

  return (
    <section className="screen settings-screen">
      <h2 className="screen-title">{SETTINGS_TITLE}</h2>

      <div className="settings-group">
        <span className="section-label">{PLUS_SECTION_LABEL}</span>
        {unlocked ? (
          <div className="plus-done">
            <span className="plus-done-title">{PLUS_DONE_TITLE}</span>
            <p className="plus-done-body">{PLUS_DONE_BODY}</p>
          </div>
        ) : (
          <div className="plus-offer">
            <p className="plus-body">{PLUS_BODY}</p>
            <ul className="plus-benefits">
              <li className="plus-benefit">{PLUS_BENEFIT_ADS}</li>
              <li className="plus-benefit">{PLUS_BENEFIT_ONCE}</li>
            </ul>
            <div className="plus-actions">
              <button type="button" className="action-primary" onClick={handleUnlock}>
                {PLUS_UNLOCK}
              </button>
              <button type="button" className="action-secondary" onClick={handleRestore}>
                {PLUS_RESTORE}
              </button>
            </div>
            {plusMessage.length > 0 ? <p className="plus-note">{plusMessage}</p> : null}
          </div>
        )}
      </div>

      <div className="settings-group">
        <span className="section-label">{SETTINGS_PRECISION_LABEL}</span>
        <div className="precision-control">
          <button
            type="button"
            className="precision-button"
            aria-label={SETTINGS_PRECISION_DECREASE}
            disabled={precision <= MIN_PRECISION}
            onClick={decrease}
          >
            -
          </button>
          <span className="precision-value num" aria-live="polite">
            {precision}
          </span>
          <button
            type="button"
            className="precision-button"
            aria-label={SETTINGS_PRECISION_INCREASE}
            disabled={precision >= MAX_PRECISION}
            onClick={increase}
          >
            +
          </button>
        </div>
        <p className="settings-body">{SETTINGS_PRECISION_BODY}</p>
      </div>

      <div className="settings-group">
        <span className="section-label">{SETTINGS_ABOUT_LABEL}</span>
        <p className="settings-body">{ABOUT_BODY}</p>
      </div>

      <div className="settings-group">
        <div className="version-row">
          <span className="settings-label-inline">{SETTINGS_VERSION_LABEL}</span>
          <span className="num">{APP_VERSION}</span>
        </div>
      </div>
    </section>
  )
}
