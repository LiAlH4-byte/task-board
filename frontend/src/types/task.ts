/**
 * Exercise 3.1 — the data model.
 *
 * Transcribe the schema and the task object from 99-reference.md into types.
 * Keep API fields in snake_case: the API speaks snake_case, and renaming at the
 * boundary buys you nothing but a mapping layer to maintain.
 */

// TODO 3.1: a union of the three column values, exactly as the API sends them.
export type TaskStatus = string;

// TODO 3.1: a union of the three priority values.
export type TaskPriority = string;

export interface Tag {
  // TODO 3.1: id, name, colour
}

export interface Task {
  // TODO 3.1: every field from the task object in 99-reference.md.
  // Think about which are nullable and which are always present.
}

// TODO 3.1: what the client may send when CREATING a task.
// Which fields does the server own and therefore refuse from the browser?
export interface NewTask {}

// TODO 3.1: editing sends any subset of the editable fields. One line.
export type TaskPatch = NewTask;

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
