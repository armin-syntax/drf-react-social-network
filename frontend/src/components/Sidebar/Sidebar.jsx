import { useAuth } from "@/hooks/useAuth";
import { Link } from "react-router-dom";
import { Search, Users, Bell, MessageCircle, UserCircle } from "lucide-react";
import styles from "./Sidebar.module.css";

export default function Sidebar() {
  const { username } = useAuth();

  return (
    <div className={styles.sidebar}>
      <Link to="/posts/">
        <Search />
      </Link>
      <Link to="/accounts/">
        <Users />
      </Link>
      <Link to="/messages/">
        <MessageCircle />
      </Link>
      <Link to="/notifications/">
        <Bell />
      </Link>
      <Link to={`/accounts/${username}/`}>
        <UserCircle />
      </Link>
    </div>
  );
};
