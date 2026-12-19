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
  const moving = tasks.find((t) => t.id === taskId);
  if (!moving) throw new Error('No task ${taskId}');



  //  2. take it out of the list
  const fromStatus = moving.status
  const others = tasks.filter((t) => t.id !== taskId)


  const renumber = (status, insertAt) => {
    const column = others
      .filter((t) => t.status === status)
      .sort((a, b) => a.position - b.position);
  if (insertAt !== null) {
    const clamped = Math.max(0, Math.min(insertAt, column.length));
    column.splice(clamped, 0, { ...moving, status });
  }
  return column.map((t, i) => ({ ...t, position: i }));
};
   
  if (fromStatus === toStatus) {
    const untouched = others.filter((t) => t.status !== toStatus);
    return [...untouched.map((t) => ({ ...t })), ...renumber(toStatus, toPosition)];
  }

  const untouched = others.filter(
    (t) => t.status !== fromStatus && t.status !== toStatus,
  );
  return [
    ...untouched.map((t) => ({ ...t })),
    ...renumber(fromStatus, null),      // close the gap left behind
    ...renumber(toStatus, toPosition),  // open a slot at the target
  ];
}
  

  //  5. return every task — the two rebuilt columns plus the untouched one
  //
  // Careful: moving within a single column is the same operation, but steps
  // 3 and 4 act on the same column. Handle that case without double-counting.
  
