function TeamMember() {
  const name = "Sarah Jenkins";
  const role = "software engineer";
  return (
    <div className="card">
      <h3>{name}</h3>
      <p className="role">{role}</p>
      <p>Passionate about building scalable web applications.</p>
      <button onClick={() => alert("Connecting...")}>connect</button>
    </div>
  );
}

export default TeamMember;
