import PostListSkeleton from "./skeletons/PostListSkeleton";
import PostCard from "../PostCard/PostCard";
import ErrorBox from "@/components/ErrorBox/ErrorBox";
import styles from "./PostList.module.css";

export default function PostList({
  posts,
  isLoading,
  errors,
}) {
  if (isLoading) {
    return <PostListSkeleton />;
  }

  if (errors?.length > 0) {
    return <ErrorBox errors={errors} />;
  }

  if (posts.length === 0) {
    return (
      <div className="w-100 d-flex flex-column align-items-center justify-content-center fw-bold py-5">
        No posts yet
      </div>
    );
  }

  return (
    <div className={styles.posts_grid}>
      {posts.map((post) => (
        <PostCard
          post={post}
          key={post.id}
        />
      ))}
    </div>
  );
}
