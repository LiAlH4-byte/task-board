/**
 * Exercise 3.1 — the data model.
 *
 * Transcribe the schema and the task object from 99-reference.md into types.
 * Keep API fields in snake_case: the API speaks snake_case, and renaming at the
 * boundary buys you nothing but a mapping layer to maintain.
 */

// TODO 3.1: a union of the three column values, exactly as the API sends them.
export type TaskStatus = 'todo' | 'in_progress' | 'done';

// TODO 3.1: a union of the three priority values.
export type TaskPriority = 'low' | 'medium' | 'high';

export interface Tag {
  id: number;
  name: string;
  colour: string;
}

export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  due_date: string | null;
  position: number;
  created_at: string;
  updated_at: string;
  completed_at: string | null;
  tags: Tag[];
}

// TODO 3.1: what the client may send when CREATING a task.
// Which fields does the server own and therefore refuse from the browser?
export interface NewTask {
  title: string;
  description?: string | null;
  status?: TaskStatus;
  priority?: TaskPriority;
  due_date?: string | null;
}

// TODO 3.1: editing sends any subset of the editable fields. One line.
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
