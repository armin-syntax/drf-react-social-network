import NotificationCard from "../NotificationCard/NotificationCard";

export default function NotificationList({ notifications }){
  return (
    <div className="d-flex flex-column gap-2">
      {notifications.map((notification) => (
        <NotificationCard notification={notification} key={notification.id} />
      ))}
    </div>
  );
};
