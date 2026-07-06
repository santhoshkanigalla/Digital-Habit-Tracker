import { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";
import "../styles/Login.css";

function Login({ setIsLoggedIn }) {
  const [name, setName] = useState("");
  const { setUsername } = useContext(UserContext);

  const handleLogin = () => {
    if (!name.trim()) return;

    setUsername(name);
    setIsLoggedIn(true);
  };

  return (
    <div className="login-container">
      <h1>Habit Tracker</h1>

      <input
        type="text"
        placeholder="Enter Username"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;