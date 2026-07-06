import { useEffect } from "react";

const useLocalStorage = (habits) => {
  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);
};

export default useLocalStorage;