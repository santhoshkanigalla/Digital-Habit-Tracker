import {
  useReducer,
  useEffect,
  useCallback,
} from "react";

import Navbar from "../components/Navbar";
import HabitForm from "../components/HabitForm";
import HabitList from "../components/HabitList";
import Statistics from "../components/Statistics";

import { habitReducer } from "../reducers/habitReducer";
import useLocalStorage from "../hooks/useLocalStorage";

import "../styles/Dashboard.css";

function Dashboard({
  setCurrentPage,
  setIsLoggedIn,
}) {
  const [habits, dispatch] =
    useReducer(
      habitReducer,
      [],
      () => {
        const saved =
          localStorage.getItem(
            "habits"
          );

        return saved
          ? JSON.parse(saved)
          : [];
      }
    );

  useLocalStorage(habits);

  const addHabit = useCallback(
    (habit) => {
      dispatch({
        type: "ADD_HABIT",
        payload: habit,
      });
    },
    []
  );

  const deleteHabit =
    useCallback((id) => {
      dispatch({
        type: "DELETE_HABIT",
        payload: id,
      });
    }, []);

  const completeHabit =
    useCallback((id) => {
      dispatch({
        type: "COMPLETE_HABIT",
        payload: id,
      });
    }, []);

  return (
    <div className="dashboard">
      <Navbar
        setCurrentPage={
          setCurrentPage
        }
        setIsLoggedIn={
          setIsLoggedIn
        }
      />

      <h1>
        Digital Habit Tracker
      </h1>

      <HabitForm
        addHabit={addHabit}
      />

      <HabitList
        habits={habits}
        completeHabit={
          completeHabit
        }
        deleteHabit={deleteHabit}
      />

      <Statistics habits={habits} />
    </div>
  );
}

export default Dashboard;