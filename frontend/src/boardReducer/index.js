import { moveCard } from '../lib/moveCard.js';

/**
 * Exercise 5d.1 — the board reducer.
 *
 * Actions map ONE-TO-ONE onto the API calls that arrive at STEP 10. That's the
 * point: MOVE_TASK is PATCH /api/tasks/:id/move, and your Exercise 2.1 kata is
 * what implements it.
 *
 *   SET_TASKS    { tasks }                        replace the whole list
 *   ADD_TASK     { task }                         append one
 *   UPDATE_TASK  { task }   task.id + any fields  merge into the matching task
 *   DELETE_TASK  { id }                           remove one
 *   MOVE_TASK    { id, status, position }         reorder / move columns
 *
 * TODO 6.1: at STEP 6 this file becomes index.ts and `action` becomes a
 *           discriminated union, so an unhandled case is a COMPILE error.
 */
export function boardReducer(tasks, action) {
  switch (action.type) {
    case 'SET_TASKS':
      // TODO 5d.1
      return tasks;
    case 'ADD_TASK':
      // TODO 5d.1 — remember: return a NEW array, never tasks.push()
      return tasks;
    case 'UPDATE_TASK':
      // TODO 5d.1 — merge action.task into the task with the same id,
      //             leave the others untouched
      return tasks;
    case 'DELETE_TASK':
      // TODO 5d.1
      return tasks;
    case 'MOVE_TASK':
      // TODO 5d.1 — one line. You already wrote this.
      return tasks;
    default:
      // Throwing here is deliberate: a typo'd action type should be loud.
      throw new Error(`Unknown action ${action.type}`);
  }
}
