function ProfileCard() {
  return (
    <>
      <h2>Task 2: Profile Card</h2>

      <div style={{ border: "1px solid #ccc", width: "50px", padding: "125px" }}>
        <img
          src="/photo.jpg"
          alt="profile"
          style={{ borderRadius: "50%" }}
        />
        <h3>P. Manimegalai</h3>
        <p>Frontend Developer</p>
      </div>
    </>
  );
}

export default ProfileCard;
