import type { TestId } from './testChecklist'

export interface TestItem {
  id: TestId
  label: string
  howToTest: string
}

export const TEST_ITEMS: TestItem[] = [
  {
    id: 'preferences-persist',
    label: 'Preferences persist after refresh',
    howToTest: 'Change a preference (e.g. min score), refresh the page, and confirm the value is unchanged.',
  },
  {
    id: 'match-score',
    label: 'Match score calculates correctly',
    howToTest: 'Compare displayed match score with expected formula (skills/keywords vs job requirements).',
  },
  {
    id: 'show-only-matches',
    label: '"Show only matches" toggle works',
    howToTest: 'Toggle the filter on/off and verify the list shows only matching jobs when enabled.',
  },
  {
    id: 'save-job-persist',
    label: 'Save job persists after refresh',
    howToTest: 'Save a job, refresh the page, and confirm it still appears in saved jobs.',
  },
  {
    id: 'apply-new-tab',
    label: 'Apply opens in new tab',
    howToTest: 'Click Apply on a job and verify the application link opens in a new browser tab.',
  },
  {
    id: 'status-update-persist',
    label: 'Status update persists after refresh',
    howToTest: 'Change a job status (e.g. Applied → Interview), refresh, and confirm the status is saved.',
  },
  {
    id: 'status-filter',
    label: 'Status filter works correctly',
    howToTest: 'Select a status filter and verify only jobs with that status are shown.',
  },
  {
    id: 'digest-top-10',
    label: 'Digest generates top 10 by score',
    howToTest: 'Open the digest view and confirm it shows exactly the top 10 jobs by match score.',
  },
  {
    id: 'digest-persists-day',
    label: 'Digest persists for the day',
    howToTest: 'Generate a digest, navigate away and back (or refresh) within the same day; digest should remain.',
  },
  {
    id: 'no-console-errors',
    label: 'No console errors on main pages',
    howToTest: 'Open DevTools Console, visit each main page (Dashboard, Jobs, Digest, etc.) and confirm no red errors.',
  },
]
