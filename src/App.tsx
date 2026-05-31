/*function App() {
  return (
    <div>
      <h1>team members app</h1>
      <p>ready to build!</p>
    </div>
  );
}
export default App;


function Profile() {
  const username = "Big Bro";
  const date = new Date().getFullYear();
  return (
    <div className="profile-card">
      <h2>user:{username}</h2>
      <p>Current Year: {date}</p>
      <p>Math calculation:{10 + 20}</p>
    </div>
  );
}

export default Profile;
*/
import Header from "./components/Header.tsx";
import "./App.css";
import TeamMember from "./components/TeamMember.tsx";

function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="team-grid">
        <TeamMember />
        <TeamMember />
        <TeamMember />
        {/* we will add components here */}
      </main>
    </div>
  );
}

export default App;
