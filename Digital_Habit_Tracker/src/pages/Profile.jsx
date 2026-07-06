import Navbar from "../components/Navbar";
import ProfileCard from "../components/ProfileCard";
import "../styles/Profile.css";

function Profile({
  setCurrentPage,
  setIsLoggedIn,
}) {
  const habits = JSON.parse(
    localStorage.getItem("habits")
  ) || [];

  return (
    <div className="profile-page">
      <Navbar
        setCurrentPage={
          setCurrentPage
        }
        setIsLoggedIn={
          setIsLoggedIn
        }
      />

      <ProfileCard habits={habits} />
    </div>
  );
}

export default Profile;