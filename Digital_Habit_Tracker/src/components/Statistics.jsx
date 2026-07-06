import { useMemo } from "react";
import "../styles/Statistics.css";

function Statistics({ habits }) {
  const totalHabits = useMemo(
    () => habits.length,
    [habits]
  );

  const completedHabits = useMemo(
    () =>
      habits.filter(
        (habit) => habit.completed
      ).length,
    [habits]
  );

  const pendingHabits = useMemo(
    () => totalHabits - completedHabits,
    [totalHabits, completedHabits]
  );

  return (
    <div className="stats-container">
      <h2>Statistics</h2>

      <div className="stats-card">
        <p>Total Habits: {totalHabits}</p>

        <p>
          Completed Habits:
          {completedHabits}
        </p>

        <p>
          Pending Habits:
          {pendingHabits}
        </p>
      </div>
    </div>
  );
}

export default Statistics;