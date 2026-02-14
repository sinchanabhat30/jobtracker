const STORAGE_KEY = 'jt-test-checklist'

export const TEST_IDS = [
  'preferences-persist',
  'match-score',
  'show-only-matches',
  'save-job-persist',
  'apply-new-tab',
  'status-update-persist',
  'status-filter',
  'digest-top-10',
  'digest-persists-day',
  'no-console-errors',
] as const

export type TestId = (typeof TEST_IDS)[number]

export type ChecklistState = Record<TestId, boolean>

export const TOTAL_TESTS = TEST_IDS.length

export function getTestChecklist(): ChecklistState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return getDefaultChecklist()
    const parsed = JSON.parse(raw) as Record<string, boolean>
    const out = { ...getDefaultChecklist() }
    TEST_IDS.forEach((id) => {
      if (typeof parsed[id] === 'boolean') out[id] = parsed[id]
    })
    return out
  } catch {
    return getDefaultChecklist()
  }
}

function getDefaultChecklist(): ChecklistState {
  return TEST_IDS.reduce((acc, id) => ({ ...acc, [id]: false }), {} as ChecklistState)
}

export function setTestChecked(id: TestId, checked: boolean): ChecklistState {
  const next = { ...getTestChecklist(), [id]: checked }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  return next
}

export function resetTestChecklist(): ChecklistState {
  const defaultList = getDefaultChecklist()
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultList))
  return defaultList
}

export function allTestsPassed(checklist: ChecklistState): boolean {
  return TEST_IDS.every((id) => checklist[id] === true)
}
