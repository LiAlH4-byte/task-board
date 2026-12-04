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
  const moving = tasks.find((t) => t.id === taskId);
  if (!moving) {
    throw new Error(`Unknown task id: ${taskId}`);
  }

  const fromStatus = moving.status;
  const rest = tasks.filter((t) => t.id !== taskId);
  const others = rest.filter(
    (t) => t.status !== fromStatus && t.status !== toStatus
  );

  const dest = rest
    .filter((t) => t.status === toStatus)
    .sort((a, b) => a.position - b.position);

  const clampedPos = Math.max(0, Math.min(toPosition, dest.length));
  dest.splice(clampedPos, 0, { ...moving, status: toStatus });

  const rebuiltDest = dest.map((t, index) => ({ ...t, position: index }));

  if (fromStatus === toStatus) {
    return [...others, ...rebuiltDest];
  }

  const rebuiltSource = rest
    .filter((t) => t.status === fromStatus)
    .sort((a, b) => a.position - b.position)
    .map((t, index) => ({ ...t, position: index }));

  return [...others, ...rebuiltSource, ...rebuiltDest];
}
