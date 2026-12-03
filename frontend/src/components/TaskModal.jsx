import TODO from '../TODO.jsx';

/**
 * Exercises 5c.1 (the shell) and 5f.1 (validation).
 *
 * ONE component, TWO modes — see the wireframe in 02-frontend.md:
 *
 *                 edit mode              create mode
 *   opened by     clicking a card        + New Task / + Add task
 *   header        "Edit task"            "New task"
 *   fields        populated              empty; status = originating column
 *   delete        shown                  hidden
 *
 * @param {object|null} task           null means create mode
 * @param {string} defaultStatus       which column create mode starts in
 */
export default function TaskModal({ task, defaultStatus, onClose, onSave, onDelete }) {
  // TODO 5c.1: render through a PORTAL into #modal-root (see index.html).
  //            A modal inside a scrolling column gets clipped by it.
  // TODO 5c.1: mount it ONCE from BoardPage, not once per card.
  // TODO 5c.1: close on Esc, the ✕, Cancel, and a backdrop click — but NOT
  //            on a click inside the modal.
  // TODO 5c.1: focus the title field on open, and clean up the key listener.
  // TODO 5f.1: hold the fields in a `draft` state object; disable Save until
  //            the title is valid AND something has actually changed.
  return <TODO exercise="5c.1 / 5f.1">TaskModal</TODO>;
}
