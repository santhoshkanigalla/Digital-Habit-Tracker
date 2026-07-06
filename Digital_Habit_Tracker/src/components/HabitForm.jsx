import { useState, useRef, useEffect } from "react";
import "../styles/HabitForm.css";

function HabitForm({ addHabit }) {
  const [habit, setHabit] = useState("");

  const inputRef = useRef();

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleAdd = () => {
    if (!habit.trim()) return;

    addHabit(habit);
    setHabit("");
  };

  return (
    <div className="habit-form">
      <input
        ref={inputRef}
        value={habit}
        onChange={(e) =>
          setHabit(e.target.value)
        }
        placeholder="Enter Habit"
      />

      <button onClick={handleAdd}>
        Add Habit
      </button>
    </div>
  );
}

export default HabitForm;