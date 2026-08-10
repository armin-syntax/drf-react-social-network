import { Link } from "react-router-dom";
import { Bookmark, Edit, Heart, MessageCircle, Share2, Trash2 } from "lucide-react";

import styles from "./PostActions.module.css";

export default function PostActions({ post, handlePostLike, handlePostDelete, handlePostSave }) {
  return (
    <div className="d-flex justify-content-between">
      <div className="d-flex gap-3 mt-2">
        <button
          onClick={handlePostLike}
          className={styles.action_btn}
        >
          <span>{post.likes_count}</span>
          <Heart
            size={25}
            fill={post.is_liked ? "black" : "none"}
          />
        </button>

        <button className={styles.action_btn}>
          <span>{post.comments_count}</span>
          <MessageCircle size={25} />
        </button>

        <button className={styles.action_btn}>
          <span>2</span>
          <Share2 size={25} />
        </button>

        <button
          onClick={handlePostSave}
          className={styles.action_btn}
        >
          <span>{post.saves_count}</span>
          <Bookmark
            size={25}
            fill={post.is_saved ? "black" : "none"}
          />
        </button>
      </div>

      {post.is_owner && (
        <div className="d-flex align-items-center gap-2 mt-2">
          <Link
            to={`/posts/${post.id}/edit/`}
            className={`${styles.action_btn} text-primary`}
          >
            <Edit size={25} />
          </Link>

          <button
            onClick={handlePostDelete}
            className={`${styles.action_btn}`}
          >
            <Trash2 size={25} color="red" />
          </button>
        </div>
      )}
    </div>
  );
};
