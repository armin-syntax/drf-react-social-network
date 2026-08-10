import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export default function ChatPageSkeleton() {
  return (
    <div className="container-fluid py-0 d-flex flex-column" style={{ maxWidth: "800px" }}>
      <div className="d-flex align-items-center p-3 border-bottom bg-white">
        <Skeleton circle width={40} height={40} />
        <div className="ms-3 flex-grow-1">
          <Skeleton width={150} height={20} />
          <Skeleton width={80} height={12} />
        </div>
      </div>

      <div className="flex-grow-1 d-flex flex-column p-2 mt-2">
        {[1, 2, 3, 4, 5].map((item) => (
          <div
            key={item}
            className={`d-flex mb-3 ${item % 2 === 0 ? 'justify-content-start' : 'justify-content-end'}`}
          >
            <div
              className={`p-3 ${item % 2 === 0 ? 'text-start' : 'text-end'}`}
              style={{
                width: '75%',
                borderRadius: '0',
                backgroundColor: '#f8f9fa'
              }}
            >
              <Skeleton height={20} />
              <div className={`mt-1 d-flex ${item % 2 === 0 ? 'justify-content-start' : 'justify-content-end'}`}>
                <Skeleton width={40} height={10} />
              </div>
            </div>
          </div>
        ))}
      </div>

        <div className="p-1 bg-white">
        <div className="input-group gap-1 d-flex align-items-center">
          <div className="flex-grow-1">
            <Skeleton height={40} style={{ width: '100%' }} />
          </div>

          <div style={{ width: '50px', flexShrink: 0 }}>
            <Skeleton height={40} width="100%" />
          </div>
        </div>
      </div>
    </div>
  );
}
