function ProfileInfo({ name, role }) {
  return (
    <div className="profile-info">
      <h1 className="profile-name">{name}</h1>
      <p className="profile-role">{role}</p>
    </div>
  )
}

export default ProfileInfo
