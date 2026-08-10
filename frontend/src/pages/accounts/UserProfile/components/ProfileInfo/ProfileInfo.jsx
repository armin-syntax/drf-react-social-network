import DefaultUserAvatar from "@/assets/images/default_user_avatar.jpeg";
import styles from "./ProfileInfo.module.css";

export default function ProfileInfo({ user }) {
  return (
    <>
      <div className="d-flex align-items-center gap-2 mb-2">
        <img 
          src={user.avatar || DefaultUserAvatar} 
          alt="profile-image" 
          className={`${styles.profile_image} rounded-circle`} 
          style={{ width: '80px', height: '80px', objectFit: 'cover' }} 
        />

        <div>
          <div className="d-flex flex-column align-items-start">
            <h5 className="mb-0 fw-bold">{user.full_name}</h5>
            <span className="text-muted">@{user.username}</span>
          </div>
        </div>
      </div>

      {user.bio && (
        <div className="row">
          <div className="col-12">
            <p className="small text-secondary mb-2" style={{ textAlign: "left" }}>
              {user.bio}
            </p>
          </div>
        </div>
      )}
    </>
  );
};
