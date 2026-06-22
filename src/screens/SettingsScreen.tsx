import { MAX_PRECISION, MIN_PRECISION } from '../logic/types'
import {
  ABOUT_BODY,
  APP_VERSION,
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
  const { precision, setPrecision } = converter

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
