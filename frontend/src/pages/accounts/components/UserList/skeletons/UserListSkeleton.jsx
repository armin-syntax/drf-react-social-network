import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function UserListSkeleton() {
  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-2">
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <div className="col" key={n}>
          <div 
            className="d-flex align-items-center p-3 mb-2"
            style={{ 
              border: '1px solid var(--border)', 
              backgroundColor: 'var(--bg-secondary)',
              height: '100%' 
            }}
          >
            <Skeleton circle width={70} height={70} />
            <div className="ms-3 overflow-hidden" style={{ flex: 1 }}>
              <Skeleton width="60%" height={15} className="mb-2" />
              <Skeleton width="40%" height={12} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
