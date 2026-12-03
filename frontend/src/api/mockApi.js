import { moveCard } from '../lib/moveCard.js';
import { SEED_TASKS, TAGS } from '../seed.js';

/**
 * Exercise 5e.1 — the mock API.  DELETE THIS FILE AT EXERCISE 10.3.
 *
 * This is what lets you build the whole frontend before you know any Flask.
 * It only pays off if swapping in the real backend later is a ONE-LINE change,
 * and that requires these functions to have exactly the signatures and return
 * shapes the real client will have. Check them against 99-reference.md.
 *
 * Three rules it must obey, because the real server does:
 *   1. `position` is assigned by the SERVER on create — end of the target
 *      column. Never read it from the caller.
 *   2. `completed_at` is set by the SERVER when status becomes 'done', and
 *      cleared when it moves back out.
 *   3. Every function returns a DEEP CLONE. Handing back a live reference lets
 *      the UI mutate the "database" by accident — something the real API
 *      cannot do, so the mock must not either.
 */

let tasks = [...SEED_TASKS];
let tags = [...TAGS];
let nextId = 100;

/** Given — fake the network. Slow enough to expose a missing loading state. */
const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms));
const clone = (x) => JSON.parse(JSON.stringify(x));

/**
 * Given — the failure switch. moveTask fails this often, so you are FORCED to
 * build optimistic rollback (Exercise 5e.3) now rather than discover it missing
 * in production. Set to 0 when you want to demo the app.
 */
export const MOVE_FAILURE_RATE = 0.2;

export async function getTasks(filters = {}) {
  await delay();
  // TODO 5e.1: return a clone of every task, sorted by position.
  // TODO 15.1:  honour filters.q (case-insensitive, title OR description),
  //             filters.due_before, and filters.tag_id.
  return clone(tasks);
}

export async function createTask(newTask) {
  await delay();
  // TODO 5e.1: build a full task object — server-assigned id, server-assigned
  //            position (end of the target column), timestamps, empty tags,
  //            null completed_at, and defaults of 'todo' / 'medium'.
  throw new Error('Exercise 5e.1: createTask not implemented');
}

export async function updateTask(id, patch) {
  await delay();
  // TODO 5e.1: merge `patch` into the matching task, bump updated_at,
  //            return a clone of the result.
  throw new Error('Exercise 5e.1: updateTask not implemented');
}

export async function moveTask(id, status, position) {
  await delay();
  if (Math.random() < MOVE_FAILURE_RATE) {
    throw new Error('Simulated network failure');
  }
  // TODO 5e.1: use moveCard to rewrite positions, then set or clear
  //            completed_at, then return a clone of the moved task.
  throw new Error('Exercise 5e.1: moveTask not implemented');
}

export async function deleteTask(id) {
  await delay();
  // TODO 5e.1
  throw new Error('Exercise 5e.1: deleteTask not implemented');
}

export async function getTags() {
  await delay();
  return clone(tags);
}
