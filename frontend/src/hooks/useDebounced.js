import { useEffect, useState } from 'react';

/**
 * Exercise 15.2 — delay a fast-changing value.
 *
 * Without this, the search box fires one request per keystroke.
 * The cleanup function IS the debounce: each new value cancels the pending
 * timer set by the previous one.
 */
export function useDebounced(value, ms = 300) {
  const [debounced, setDebounced] = useState(value);
  // TODO 15.2: set a timer that copies `value` into `debounced` after `ms`,
  //            and clear it on cleanup.
  return debounced;   // currently un-debounced
}
