import { useRef } from "react";
import { Link } from "react-router-dom";
import DefaultPostImage from "@/assets/images/default_post_image.jpg";
import styles from "./PostCard.module.css";

export default function PostCard({ post }) {
  const videoRef = useRef(null);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.log("Autoplay prevented:", error);
      });
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <Link to={`/posts/${post.id}/`} className={styles.post_item}>
      {post.media_type === 'video' ? (
        <video
          ref={videoRef}
          src={post.media}
          className={styles.post_media}
          muted
          playsInline
          loop
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        />
      ) : (
        <img
          src={post.media || DefaultPostImage}
          alt="post-media"
          className={styles.post_media}
        />
      )}
    </Link>
  );
}
