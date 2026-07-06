import "../styles/HabitItem.css";

function HabitItem({
  habit,
  completeHabit,
  deleteHabit,
}) {
  return (
    <div className="habit-item">
      <span
        style={{
          textDecoration: habit.completed
            ? "line-through"
            : "none",
        }}
      >
        {habit.name}
      </span>

      <div>
        <button
          onClick={() =>
            completeHabit(habit.id)
          }
        >
          Complete
        </button>

        <button
          onClick={() =>
            deleteHabit(habit.id)
          }
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default HabitItem;