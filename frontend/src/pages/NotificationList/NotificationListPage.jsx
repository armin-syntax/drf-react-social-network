import { useState } from "react";
import NotificationList from "./components/NotificationList/NotificationList";
import DefaultUserAvatar from "@/assets/images/default_user_avatar.jpeg";

export default function NotificationListPage(){
  const [notifications] = useState([
    {
      id: 1,
      type: "like",
      user: { id: 1, username: "armin_lambda", avatar: DefaultUserAvatar },
      date: "2026-01-04",
      is_read: false
    },
    {
      id: 2,
      type: "follow",
      user: { id: 2, username: "ali_joon", avatar: DefaultUserAvatar },
      date: "2026-01-04",
      is_read: false
    },
    {
      id: 3,
      type: "comment",
      user: { id: 3, username: "khode_amir", avatar: DefaultUserAvatar },
      date: "2026-01-04",
      is_read: false
    },
    {
      id: 4,
      type: "story",
      user: { id: 4, username: "cyber_sec", avatar: DefaultUserAvatar },
      date: "2026-01-04",
      is_read: false
    },
    {
      id: 5,
      type: "post",
      user: { id: 4, username: "cyber_sec", avatar: DefaultUserAvatar },
      date: "2026-01-04",
      is_read: false
    }
  ]);

  return (
    <div className="container py-4" style={{ maxWidth: "720px" }}>
      <h4 className="fw-bold mb-3">Notifications</h4>
      <NotificationList notifications={notifications} />
    </div>
  );
};
