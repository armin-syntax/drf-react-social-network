import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { ArrowLeft } from "lucide-react";

import api from "@/services/api";
import getErrorMessages from "@/utils/getErrorMessages";

import PostList from "../components/PostList/PostList";
import SearchForm from "@/components/SearchForm/SearchForm";

export default function SavedPostsPage() {
  const { username } = useAuth();

  const [posts, setPosts] = useState([]);
  const [errors, setErrors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPosts = async (query = "") => {
    setIsLoading(true);
    setErrors([]);

    try {
      const { data } = await api.get(
        `/accounts/${username}/saved-posts/`,
        {
          params: query ? { search: query } : {},
        }
      );

      setPosts(data);
    } catch (error) {
      setErrors(getErrorMessages(error));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [username]);

  const handleSearch = (query) => {
    fetchPosts(query);
  };

  return (
    <div className="d-flex flex-column gap-4">
      <Link
        to={`/accounts/${username}/`}
        className="btn btn-link text-dark text-decoration-none p-0 d-inline-flex align-items-center gap-1 align-self-start"
      >
        <ArrowLeft size={18} />

        <span style={{ fontSize: "0.9rem" }}>
          Back
        </span>
      </Link>

      <SearchForm
        placeholder="Search saved posts..."
        onSearch={handleSearch}
      />

      <PostList
        posts={posts}
        isLoading={isLoading}
        errors={errors}
      />
    </div>
  );
}
