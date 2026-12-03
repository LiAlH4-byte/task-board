/**
 * Sample tasks, so the board is never empty while you build it.
 * Shape matches the task object in the API contract (99-reference.md).
 *
 * Deliberately includes edge cases you must handle:
 *   - id 3 has NO description, NO due date, NO tags  → those rows are omitted
 *   - id 4 is overdue and not done                   → red due chip
 *   - id 5 is done with a past date                  → muted, NOT red
 */
export const TAGS = [
  { id: 1, name: 'Work', colour: '#bcd4f0' },
  { id: 2, name: 'Personal', colour: '#e0cdf0' },
  { id: 3, name: 'Design', colour: '#c7e6c7' },
  { id: 4, name: 'Infra', colour: '#bcd4f0' },
];

export const SEED_TASKS = [
  {
    id: 1, title: 'Write the Q3 report',
    description: 'Pull the numbers from the finance sheet…',
    status: 'todo', priority: 'high', due_date: '2026-09-12', position: 0,
    created_at: '2026-09-02T09:14:00Z', updated_at: '2026-09-10T16:02:00Z',
    completed_at: null, tags: [TAGS[0]],
  },
  {
    id: 2, title: 'Book dentist appointment',
    description: 'Ring the surgery, ask for a morning slot',
    status: 'todo', priority: 'low', due_date: '2026-09-20', position: 1,
    created_at: '2026-09-03T11:00:00Z', updated_at: '2026-09-03T11:00:00Z',
    completed_at: null, tags: [TAGS[1]],
  },
  {
    id: 3, title: 'Review PR #214',
    description: null,
    status: 'todo', priority: 'medium', due_date: null, position: 2,
    created_at: '2026-09-04T08:30:00Z', updated_at: '2026-09-04T08:30:00Z',
    completed_at: null, tags: [],
  },
  {
    id: 4, title: 'Redesign onboarding flow',
    description: 'Wireframes signed off, building screens',
    status: 'in_progress', priority: 'high', due_date: '2026-01-15', position: 0,
    created_at: '2026-09-01T10:00:00Z', updated_at: '2026-09-09T14:20:00Z',
    completed_at: null, tags: [TAGS[2]],
  },
  {
    id: 5, title: 'Set up the CI pipeline',
    description: 'GitHub Actions, tests run on every push',
    status: 'done', priority: 'medium', due_date: '2026-01-08', position: 0,
    created_at: '2026-08-28T09:00:00Z', updated_at: '2026-09-08T17:45:00Z',
    completed_at: '2026-09-08T17:45:00Z', tags: [TAGS[3]],
  },
];
