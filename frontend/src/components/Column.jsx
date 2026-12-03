import TODO from '../TODO.jsx';
import TaskCard from './TaskCard.jsx';

/**
 * Exercise 5a.1 — one column of the board.
 *
 * @param {string} status    'todo' | 'in_progress' | 'done'
 * @param {string} label     'To Do' | 'In Progress' | 'Completed'
 * @param {Array}  tasks     already filtered to this column and sorted by position
 * @param {Function} onCardClick   (task) => void
 * @param {Function} onAddClick    (status) => void — opens the modal in create mode
 */
export default function Column({ status, label, tasks, onCardClick, onAddClick }) {
  // TODO 5a.1: render the header (label + a live count of `tasks`),
  //            the cards, and the dashed "+ Add task" target.
  //            The count must be derived from `tasks`, never hardcoded.
  // TODO 5g.2: make the column itself a drop target, so a card can be dropped
  //            into an EMPTY column. useDroppable({ id: status, data: { status } })
  return <TODO exercise="5a.1">Column: {label}</TODO>;
}
