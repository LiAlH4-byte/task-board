/**
 * Exercise 3.1 — the data model.
 *
 * Transcribe the schema and the task object from 99-reference.md into types.
 * Keep API fields in snake_case: the API speaks snake_case, and renaming at the
 * boundary buys you nothing but a mapping layer to maintain.
 */

// The three columns. Fixed by the product — not user-configurable.
// These strings are exactly what the API sends and accepts.
export type TaskStatus = 'todo' | 'in_progress' | 'done';

export type TaskPriority = 'low' | 'medium' | 'high';

export interface Tag {
  id: number;
  name: string;
  colour: string; // hex, e.g. '#6c8ebf'
}

export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  due_date: string | null;    // 'YYYY-MM-DD'
  position: number;           // order within its column, 0-based
  created_at: string;         // ISO-8601 'YYYY-MM-DDTHH:MM:SSZ'
  updated_at: string;
  completed_at: string | null;
  tags: Tag[];
}

// What the client is allowed to send when creating a task.
// id, position, user_id, and the timestamps are set by the server
// and never accepted from the browser.
export interface NewTask {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  due_date?: string | null;
}

// Editing sends any subset of the editable fields.
export type TaskPatch = Partial<NewTask>;

export interface TaskFilters {
  q?: string;
  tag_id?: number[];
  due_before?: string;
}

/** Given — the three columns, in board order. */
export const COLUMNS: { status: TaskStatus; label: string }[] = [
  { status: 'todo', label: 'To Do' },
  { status: 'in_progress', label: 'In Progress' },
  { status: 'done', label: 'Completed' },
];
