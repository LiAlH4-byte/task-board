import { useState } from 'react';
import Board from '../components/Board.jsx';
import TopBar from '../components/TopBar.jsx';
import TaskModal from '../components/TaskModal.jsx';
import { SEED_TASKS } from '../seed.js';

/**
 * The board screen. Owns all the UI state.
 *
 * What lives WHERE, and why:
 *   tasks        → useTasks() (Exercise 5e.2). Starts as SEED_TASKS so you can
 *                  build 5a–5d before there's any data layer at all.
 *   modal state  → plain useState here. NOT global — nothing else needs it.
 *   filters      → plain useState here, passed down to TopBar.
 *   auth         → AuthContext (Exercise 11.3). The only global state.
 */
export default function BoardPage() {
  const [tasks, setTasks] = useState(SEED_TASKS);   // Exercise 5e.2 replaces this
  const [filters, setFilters] = useState({});

  // TODO 5c.1: modal state — is it open, and which task is it editing?
  //            Two pieces of information; `null` task means create mode.
  const [modal, setModal] = useState(null);

  return (
    <>
      <TopBar filters={filters} onFiltersChange={setFilters} onNewTask={() => {}} />
      <Board
        tasks={tasks}
        onMove={() => {}}          /* TODO 5g.1: wire to useTasks().move */
        onCardClick={() => {}}     /* TODO 5c.1: open the modal in edit mode */
        onAddClick={() => {}}      /* TODO 5c.1: open it in create mode */
      />
      {/* TODO 5c.1: render TaskModal here — ONCE — only when the modal is open */}
    </>
  );
}
