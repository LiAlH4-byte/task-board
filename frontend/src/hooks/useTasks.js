import { useCallback, useEffect, useReducer, useState } from 'react';
import * as api from '../api/mockApi.js';   // ← Exercise 10.3 changes ONLY this line
import { boardReducer } from '../boardReducer/index.js';

/**
 * Exercises 5e.2 (load) and 5e.3 (optimistic move).
 *
 * Components must NEVER import the api module directly — they call this hook.
 * That indirection is exactly what makes Exercise 10.3 a one-line swap.
 *
 * TODO 6.2: at STEP 6 this becomes useTasks.ts with a declared
 *           UseTasksResult return type — the hook's contract, written down.
 */
export function useTasks(filters = {}) {
  const [tasks, dispatch] = useReducer(boardReducer, []);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // TODO 5e.2: load the tasks and dispatch SET_TASKS.
    //
    // Two traps, both of which §11 exists to teach you:
    //   1. Return a cleanup function that IGNORES a response which arrives
    //      after this effect was superseded. Without it, typing fast in the
    //      search box shows results for an earlier keystroke.
    //   2. The dependency array must hold PRIMITIVES. `[filters]` refetches on
    //      every render, because a fresh object is never === the last one.
  }, [filters.q, filters.due_before, filters.tag_id?.join(',')]);

  const move = useCallback(
    async (id, status, position) => {
      // TODO 5e.3: an OPTIMISTIC move, in four beats:
      //   1. snapshot the current tasks
      //   2. dispatch MOVE_TASK immediately — the card moves before the
      //      request resolves, which is what makes dragging feel instant
      //   3. on success, dispatch UPDATE_TASK with the server's version, so
      //      server-owned fields (completed_at, updated_at) are reconciled
      //   4. on failure, restore the snapshot and rethrow so the caller can
      //      show a toast
      throw new Error('Exercise 5e.3 not implemented');
    },
    [tasks],
  );

  // TODO 5e.2: create, update, remove — same shape, no optimism needed.
  //            A card appearing 250ms late is fine; a card that doesn't
  //            follow your cursor is not.

  return { tasks, isLoading, error, move };
}
