import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function ProfileCard({ habits }) {
  const { username } =
    useContext(UserContext);

  const completedCount =
    habits.filter(
      (habit) => habit.completed
    ).length;

  return (
    <div className="profile-card">
      <h2>User Profile</h2>

      <p>
        <strong>Username:</strong>{" "}
        {username}
      </p>

      <p>
        <strong>
          Completed Habits:
        </strong>{" "}
        {completedCount}
      </p>
    </div>
  );
}

export default ProfileCard;