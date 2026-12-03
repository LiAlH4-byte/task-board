/**
 * Zero-dependency checker for Exercise 2.1.   Run:  npm run check:movecard
 *
 * Nine assertions. They are the "Done when" list, executable.
 */
import { moveCard } from '../src/lib/moveCard.js';

let pass = 0;
const fails = [];

function check(name, fn) {
  try {
    fn();
    pass++;
    console.log(`  \x1b[32m✓\x1b[0m ${name}`);
  } catch (e) {
    fails.push(name);
    console.log(`  \x1b[31m✗\x1b[0m ${name}\n      ${e.message}`);
  }
}

const eq = (actual, expected, msg) => {
  const a = JSON.stringify(actual), b = JSON.stringify(expected);
  if (a !== b) throw new Error(`${msg ?? ''}\n      expected ${b}\n      got      ${a}`);
};

/** [id, status, position] triples, sorted, for readable comparisons. */
const shape = (tasks) =>
  tasks
    .map((t) => [t.id, t.status, t.position])
    .sort((x, y) => x[1].localeCompare(y[1]) || x[2] - y[2]);

const board = () => [
  { id: 1, status: 'todo', position: 0 },
  { id: 2, status: 'todo', position: 1 },
  { id: 3, status: 'todo', position: 2 },
  { id: 4, status: 'in_progress', position: 0 },
  { id: 5, status: 'in_progress', position: 1 },
  { id: 6, status: 'done', position: 0 },
];

/** Every column must be numbered 0..n-1 with no gaps and no duplicates. */
function assertContiguous(tasks) {
  for (const status of ['todo', 'in_progress', 'done']) {
    const ps = tasks.filter((t) => t.status === status)
                    .map((t) => t.position).sort((a, b) => a - b);
    const want = ps.map((_, i) => i);
    if (JSON.stringify(ps) !== JSON.stringify(want)) {
      throw new Error(`column "${status}" is ${JSON.stringify(ps)}, expected ${JSON.stringify(want)}`);
    }
  }
}

console.log('\nExercise 2.1 — moveCard\n');

check('moves a card to another column at position 0', () => {
  const out = moveCard(board(), 2, 'in_progress', 0);
  eq(shape(out), [
    [6, 'done', 0],
    [2, 'in_progress', 0], [4, 'in_progress', 1], [5, 'in_progress', 2],
    [1, 'todo', 0], [3, 'todo', 1],
  ]);
  assertContiguous(out);
});

check('closes the gap in the column it left', () => {
  const out = moveCard(board(), 1, 'done', 0);
  const todo = out.filter((t) => t.status === 'todo').sort((a, b) => a.position - b.position);
  eq(todo.map((t) => [t.id, t.position]), [[2, 0], [3, 1]], 'todo should renumber to 0,1');
});

check('appends when toPosition is past the end', () => {
  const out = moveCard(board(), 1, 'in_progress', 99);
  const ip = out.filter((t) => t.status === 'in_progress').sort((a, b) => a.position - b.position);
  eq(ip.map((t) => t.id), [4, 5, 1], 'moved card should be last');
  assertContiguous(out);
});

check('reorders downward within one column', () => {
  const out = moveCard(board(), 1, 'todo', 2);
  const todo = out.filter((t) => t.status === 'todo').sort((a, b) => a.position - b.position);
  eq(todo.map((t) => t.id), [2, 3, 1]);
});

check('reorders upward within one column', () => {
  const out = moveCard(board(), 3, 'todo', 0);
  const todo = out.filter((t) => t.status === 'todo').sort((a, b) => a.position - b.position);
  eq(todo.map((t) => t.id), [3, 1, 2]);
});

check('a same-column, same-position move is a no-op', () => {
  const out = moveCard(board(), 2, 'todo', 1);
  eq(shape(out), shape(board()));
});

check('every column stays contiguous after 200 random moves', () => {
  let tasks = board();
  const statuses = ['todo', 'in_progress', 'done'];
  for (let i = 0; i < 200; i++) {
    const t = tasks[Math.floor(Math.random() * tasks.length)];
    tasks = moveCard(tasks, t.id,
      statuses[Math.floor(Math.random() * 3)],
      Math.floor(Math.random() * 4));
    assertContiguous(tasks);
    if (tasks.length !== 6) throw new Error(`lost or duplicated a task: ${tasks.length} !== 6`);
  }
});

check('does not mutate its input', () => {
  const before = board();
  const snapshot = JSON.stringify(before);
  moveCard(before, 1, 'done', 0);
  if (JSON.stringify(before) !== snapshot) {
    throw new Error('the input array (or its objects) was modified');
  }
});

check('throws on an unknown id', () => {
  let threw = false;
  try { moveCard(board(), 999, 'todo', 0); } catch { threw = true; }
  if (!threw) throw new Error('expected a throw for a nonexistent task id');
});

const total = pass + fails.length;
console.log(`\n${pass}/${total} passing`);
if (fails.length) { console.log('\nStill failing:'); fails.forEach((f) => console.log('  - ' + f)); process.exit(1); }
console.log('\nAll green — Exercise 2.1 done.\n');
