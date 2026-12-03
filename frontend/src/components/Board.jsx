import { COLUMNS } from '../types/task';
import Column from './Column.jsx';

/**
 * Exercises 5a.1 (group the tasks) and 5g.1 (drag and drop).
 *
 * @param {Array} tasks   ONE flat array of every task — not three arrays
 * @param {Function} onMove  (taskId, toStatus, toPosition) => Promise<void>
 */
export default function Board({ tasks, onMove, onCardClick, onAddClick }) {
  // TODO 5a.1: derive the three columns by GROUPING `tasks` by status and
  //            sorting each group by position. Map over COLUMNS — do not
  //            write the same block three times.
  //
  // TODO 5g.1: wrap the board in <DndContext> and each column in
  //            <SortableContext>. In onDragEnd, work out the destination
  //            status and the destination index, then call onMove.
  //
  //            The awkward part: `over` can be either a CARD or a COLUMN.
  //            A card's droppable carries data.current.status; a column's id
  //            IS the status. Handle both.
  return (
    <div className="board">
      {COLUMNS.map(({ status, label }) => (
        <Column
          key={status}
          status={status}
          label={label}
          tasks={[]}                      /* TODO 5a.1: the grouped, sorted slice */
          onCardClick={onCardClick}
          onAddClick={onAddClick}
        />
      ))}
    </div>
  );
}
