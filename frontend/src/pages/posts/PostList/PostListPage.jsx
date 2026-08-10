import { useState, useEffect } from "react";
import api from "@/services/api";
import getErrorMessages from "@/utils/getErrorMessages";

import PostList from "../components/PostList/PostList";
import SearchForm from "@/components/SearchForm/SearchForm";

export default function PostListPage() {
  const [posts, setPosts] = useState([]);
  const [errors, setErrors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPosts = async (query = "") => {
    setIsLoading(true);
    setErrors([]);

    try {
      const params = {};

      if (query.trim()) {
        params.search = query.trim();
      }

      const { data } = await api.get("/posts/", {
        params,
      });

      setPosts(data);
    } catch (error) {
      setErrors(getErrorMessages(error));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSearch = (query) => {
    fetchPosts(query);
  };

  return (
    <div className="d-flex flex-column gap-4">
      <SearchForm
        placeholder="Search posts..."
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
