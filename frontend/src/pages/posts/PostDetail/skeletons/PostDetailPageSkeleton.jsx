import Skeleton from "react-loading-skeleton";

import styles from "../PostDetailPage.module.css";
import "react-loading-skeleton/dist/skeleton.css";

export default function PostDetailPageSkeleton() {
    return (
    <div className="d-flex flex-column">
      <Skeleton height={400} />
        
      <Skeleton width={300} height={30} />
    
      <Skeleton width={300} height={20} />

      <div className={`d-flex flex-column gap-3 ${styles.comments_section}`}>
        <Skeleton height={40} />

        <div className="d-flex flex-column gap-2">
          {[1, 2, 3].map((n) => (
            <Skeleton height={100} key={n} />
          ))}
        </div>
      </div>
    </div>
  );
};
