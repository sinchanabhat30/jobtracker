import { useState, useCallback, useEffect } from 'react'
import {
  getTestChecklist,
  setTestChecked,
  resetTestChecklist,
  allTestsPassed,
  TOTAL_TESTS,
  type TestId,
} from '../testChecklist'
import type { ChecklistState } from '../testChecklist'
import { TEST_ITEMS } from '../testChecklistItems'

function Tooltip({ text, children }: { text: string; children: React.ReactNode }) {
  const [show, setShow] = useState(false)
  return (
    <span
      className="tooltip-wrap"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
    >
      {children}
      {show && <span className="tooltip" role="tooltip">{text}</span>}
    </span>
  )
}

interface TestChecklistPageProps {
  checklist: ChecklistState
  onChecklistChange: (next: ChecklistState) => void
}

export default function TestChecklistPage({ checklist, onChecklistChange }: TestChecklistPageProps) {
  const [localChecklist, setLocalChecklist] = useState(checklist)

  const passed = Object.values(localChecklist).filter(Boolean).length

  const handleToggle = useCallback(
    (id: TestId) => {
      const next = setTestChecked(id, !localChecklist[id])
      setLocalChecklist(next)
      onChecklistChange(next)
    },
    [localChecklist, onChecklistChange]
  )

  const handleReset = useCallback(() => {
    const next = resetTestChecklist()
    setLocalChecklist(next)
    onChecklistChange(next)
  }, [onChecklistChange])

  useEffect(() => {
    setLocalChecklist(getTestChecklist())
  }, [])

  useEffect(() => {
    setLocalChecklist(checklist)
  }, [checklist])

  return (
    <div className="test-page">
      <header className="test-header">
        <h1>Built-In Test Checklist</h1>
        <p className="test-subtitle">Verify all items before shipping.</p>
      </header>

      <section className="test-summary">
        <div className="test-summary-count">
          Tests Passed: <strong>{passed}</strong> / {TOTAL_TESTS}
        </div>
        {passed < TOTAL_TESTS && (
          <p className="test-warning" role="alert">
            Resolve all issues before shipping.
          </p>
        )}
      </section>

      <ul className="test-list" aria-label="Test checklist">
        {TEST_ITEMS.map((item) => (
          <li key={item.id} className="test-item">
            <label className="test-item-label">
              <input
                type="checkbox"
                checked={localChecklist[item.id]}
                onChange={() => handleToggle(item.id)}
                aria-describedby={item.id + '-hint'}
              />
              <span className="check-label">{item.label}</span>
              <Tooltip text={item.howToTest}>
                <span className="how-link" id={item.id + '-hint'} aria-label="How to test">
                  How to test
                </span>
              </Tooltip>
            </label>
          </li>
        ))}
      </ul>

      <div className="test-actions">
        <button type="button" className="btn-reset" onClick={handleReset}>
          Reset Test Status
        </button>
      </div>
    </div>
  )
}
