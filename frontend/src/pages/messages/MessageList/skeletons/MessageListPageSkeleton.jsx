import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export default function MessageListPageSkeleton() {
  return (
    <div className="container-fluid py-3" style={{ maxWidth: "800px" }}>
      <div className="mb-4">
        <Skeleton width={100} height={30} />
      </div>
      
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <div key={item} className="d-flex align-items-center p-3 border-bottom bg-white">
          <Skeleton circle width={45} height={45} />
          <div className="ms-3 flex-grow-1">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <Skeleton width={120} />
              <Skeleton width={50} />
            </div>
            <Skeleton width={200} />
          </div>
        </div>
      ))}
    </div>
  );
}
