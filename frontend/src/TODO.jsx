/**
 * Placeholder so the app always boots. Delete each <TODO /> as you implement
 * the exercise it names — when none are left, you're done with that step.
 */
export default function TODO({ exercise, children }) {
  return (
    <div className="todo">
      <strong>TODO — Exercise {exercise}</strong>
      {children && <p>{children}</p>}
    </div>
  );
}
