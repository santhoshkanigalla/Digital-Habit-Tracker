import HabitItem from "./HabitItem";
import "../styles/HabitList.css";

function HabitList({
  habits,
  completeHabit,
  deleteHabit,
}) {
  return (
    <div className="habit-list">
      {habits.map((habit) => (
        <HabitItem
          key={habit.id}
          habit={habit}
          completeHabit={completeHabit}
          deleteHabit={deleteHabit}
        />
      ))}
    </div>
  );
}

export default HabitList;