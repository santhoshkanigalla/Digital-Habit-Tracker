import "../styles/Navbar.css";

function Navbar({
  setCurrentPage,
  setIsLoggedIn,
}) {
  return (
    <nav className="navbar">
      <button
        onClick={() =>
          setCurrentPage("dashboard")
        }
      >
        Dashboard
      </button>

      <button
        onClick={() =>
          setCurrentPage("profile")
        }
      >
        Profile
      </button>

      <button
        onClick={() => setIsLoggedIn(false)}
      >
        Logout
      </button>
    </nav>
  );
}

export default Navbar;