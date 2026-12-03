/**
 * Exercise 2.1 — the keystone function.
 *
 * Cards within a column are ordered by an integer `position`, numbered
 * 0, 1, 2, … with NO gaps. Moving a card has to rewrite the positions of both
 * the column it left and the column it landed in.
 *
 * This same function is used by:
 *   - the board reducer          (Exercise 5d.1)
 *   - the drag handler           (Exercise 5g.1)
 *   - the mock API               (Exercise 5e.1)
 * and its logic is reimplemented in SQL by the move endpoint (Exercise 10.2).
 * Get it right once, here, where it costs nothing.
 *
 * Verify with:  npm run check:movecard
 *
 * @param {Array<{id:number,status:string,position:number}>} tasks
 * @param {number} taskId      the card being moved
 * @param {string} toStatus    the column it lands in
 * @param {number} toPosition  the index it should occupy in that column
 * @returns {Array} a NEW array; `tasks` must not be mutated
 */
export function moveCard(tasks, taskId, toStatus, toPosition) {
  // TODO 2.1
  //  1. find the card being moved (throw if the id doesn't exist)
  //  2. take it out of the list
  //  3. renumber the column it LEFT, to close the gap
  //  4. renumber the column it JOINED, inserting it at toPosition
  //  5. return every task — the two rebuilt columns plus the untouched one
  //
  // Careful: moving within a single column is the same operation, but steps
  // 3 and 4 act on the same column. Handle that case without double-counting.
  throw new Error('Exercise 2.1 not implemented');
}
