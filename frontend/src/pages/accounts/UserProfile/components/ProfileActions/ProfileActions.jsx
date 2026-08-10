import { Link } from "react-router-dom";
import { Bookmark, Settings } from "lucide-react";

export default function ProfileActions({ user, handleFollow }) {
  return (
    <div className="row g-2 align-items-center">
      <div className="col-12 col-md-auto mb-1 mb-md-0">
        <div className="d-flex gap-2">
          {user.is_owner ? (
            <>
              <Link to="/posts/new-post/" className="btn btn-primary btn-sm px-3">
                New Post
              </Link>
              
              <Link
                to="/me/saved-posts/"
                className="btn btn-outline-dark btn-sm px-3"
              >
                <Bookmark size={18} />
              </Link>
              
              <Link
                to="/settings/"
                className="btn btn-outline-dark btn-sm px-3"
              >
                <Settings size={18} />
              </Link>
            </>
          ) : (
            <>
              {!user.is_following ? (
                <button
                  onClick={handleFollow}
                  className="btn btn-sm btn-primary px-3"
                >
                  Follow
                </button>
              ) : (
                <button
                  onClick={handleFollow}
                  className="btn btn-sm btn-danger px-3"
                >
                  Unfollow
                </button>
              )}
              <Link className="btn btn-sm btn-dark px-3">Message</Link>
            </>
          )}
        </div>
      </div>

      <div className="col-12 col-md-auto">
        <div className="d-flex gap-2 justify-content-start justify-content-md-end">
          <Link to={`/accounts/${user.username}/followers/`} className="btn btn-light btn-sm border px-3">
            <span className="fw-bold">{user.followers_count}</span> <small className="text-muted">Followers</small>
          </Link>
          <Link to={`/accounts/${user.username}/following/`} className="btn btn-light btn-sm border px-3">
            <span className="fw-bold">{user.following_count}</span> <small className="text-muted">Following</small>
          </Link>
          <span className="btn btn-light btn-sm border px-3">
            <span className="fw-bold">{user.posts_count}</span> <small className="text-muted">Posts</small>
          </span>
        </div>
      </div>
    </div>
  );
};
