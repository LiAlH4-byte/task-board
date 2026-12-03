import TODO from '../TODO.jsx';

/**
 * Exercises 5a.2 (render it) and 5b.1 (conditional anatomy).
 *
 * Card anatomy, top to bottom — see 99-reference.md:
 *   title            bold, one line, ellipsis
 *   description      one line, grey, OMITTED ENTIRELY if there is none
 *   priority badge   LOW / MEDIUM / HIGH
 *   due-date chip    "Due 12 Sep", red if overdue AND not done, omitted if none
 *   tag pills        one per tag, in the tag's own colour, omitted if none
 *
 * Cards in the Completed column are muted so the eye skips them.
 */
export default function TaskCard({ task, onClick }) {
  // TODO 5a.2: render the title, and make the whole card clickable.
  // TODO 5b.1: add the four conditional rows above. Nothing renders empty —
  //            an absent description means no <p> at all, not an empty one.
  // TODO 5b.1: compute `isOverdue`. A task is overdue if it has a due date,
  //            that date is before today, AND it is not already done.
  //            Hint: ISO date strings compare correctly with < and >.
  return <TODO exercise="5a.2 / 5b.1">TaskCard: {task?.title ?? 'no task'}</TODO>;
}
