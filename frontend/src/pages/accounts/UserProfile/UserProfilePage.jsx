import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "@/services/api";
import getErrorMessages from "@/utils/getErrorMessages";
import UserProfilePageSkeleton from "./skeletons/UserProfilePageSkeleton";
import ProfileInfo from "./components/ProfileInfo/ProfileInfo";
import ProfileActions from "./components/ProfileActions/ProfileActions";
import PostList from "@/pages/posts/components/PostList/PostList";
import ErrorBox from "@/components/ErrorBox/ErrorBox";
import styles from "./UserProfilePage.module.css";

export default function UserProfilePage() {
  const { username } = useParams();
  const [user, setUser] = useState({});
  const [posts, setPosts] = useState([]);
  const [isUserLoading, setIsUserLoading] = useState(true);
  const [isPostsLoading, setIsPostsLoading] = useState(true);
  const [errors, setErrors] = useState([]);

  const fetchUser = async () => {
    setIsUserLoading(true);

    try {
      const { data } = await api.get(`/accounts/${username}/`);
      setUser(data);
    } catch (error) {
      setErrors(getErrorMessages(error));
    } finally {
      setIsUserLoading(false);
    }
  };

  const fetchPosts = async () => {
    setIsPostsLoading(true);

    try {
      const { data } = await api.get(`/accounts/${username}/posts/`);
      setPosts(data);
    } catch (error) {
      setErrors(getErrorMessages(error));
    } finally {
      setIsPostsLoading(false);
    }
  };

  const handleFollow = async () => {
    try {
      const { data } = await api.post(`/accounts/${username}/follow/`);

      setUser((prev) => ({
        ...prev,
        is_following: data.is_following,
        followers_count: data.followers_count,
      }));
    } catch {}
  };

  useEffect(() => {
    setErrors([]);

    fetchUser();
    fetchPosts();
  }, [username]);

  if (isUserLoading) {
    return <UserProfilePageSkeleton />
  }

  if (errors.length > 0) {
    return <ErrorBox errors={errors} />;
  }

  return (
    <div className={styles.profile_container}>
      <div className={`${styles.profile_section} h-ft d-flex flex-column flex-shrink-0 text-center gap-1`}>
        <ProfileInfo user={user} />
        <ProfileActions
          user={user}
          fetchUser={fetchUser}
          handleFollow={handleFollow}
        />
      </div>

      <PostList posts={posts} isLoading={isPostsLoading} />
    </div>
  );
}
