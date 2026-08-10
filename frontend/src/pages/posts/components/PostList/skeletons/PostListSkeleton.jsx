import Skeleton from "react-loading-skeleton";
import postListStyles from "../PostList.module.css";
import postCardStyle from "../../PostCard/PostCard.module.css";
import "react-loading-skeleton/dist/skeleton.css";

export default function PostListSkeleton() {
  return (
    <div className={postListStyles.posts_grid}>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
        <Skeleton key={n} className={postCardStyle.post_item} />
      ))}      
    </div>
  );
};
