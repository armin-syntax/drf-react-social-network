import Skeleton from "react-loading-skeleton";
import PostListSkeleton from "@/pages/posts/components/PostList/skeletons/PostListSkeleton";
import styles from "../UserProfilePage.module.css";
import "react-loading-skeleton/dist/skeleton.css";

export default function UserProfilePageSkeleton() {
  return (
    <div className={styles.profile_container}>
      <div className={styles.profile_info}>
        <div className="d-flex flex-column gap-1 align-items-start">
          <div className="d-flex align-items-center gap-3">
            <Skeleton circle width={100} height={100} />

            <div className="d-flex flex-column align-items-baseline">
              <Skeleton width={160} count={2} />
            </div>
          </div>

          <Skeleton width={230} height={10} count={3} />
          
          <div className="d-flex gap-1">
            <Skeleton width={100} height={40} />
            <Skeleton width={50} height={40} />
          </div>

          <div className="d-flex gap-2">
            <Skeleton width={100} height={40} />
            <Skeleton width={100} height={40} />
            <Skeleton width={100} height={40} />
          </div>
        </div>
      </div>

      <PostListSkeleton />
    </div>
  );
};