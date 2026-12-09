function ProfilePhoto({ src, alt }) {
  return (
    <div className="photo-wrapper">
      <img src={src} alt={alt} className="profile-photo" />
    </div>
  )
}

export default ProfilePhoto
