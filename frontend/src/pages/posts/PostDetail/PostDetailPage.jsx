import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "@/hooks/useForm";
import api from "@/services/api";
import getErrorMessages from "@/utils/getErrorMessages";

import PostMedia from "./components/PostMedia/PostMedia";
import PostActions from "./components/PostActions/PostActions";
import PostInfo from "./components/PostInfo/PostInfo";
import CommentForm from "./components/CommentForm/CommentForm";
import CommentList from "./components/CommentList/CommentList";
import DefaultPostImage from "@/assets/images/default_post_image.jpg";
import PostDetailPageSkeleton from "./skeletons/PostDetailPageSkeleton";
import ErrorBox from "@/components/ErrorBox/ErrorBox";

import styles from "./PostDetailPage.module.css";

export default function PostDetailPage() {
  const navigate = useNavigate();
  const { postId } = useParams();

  const [post, setPost] = useState({});
  const [comments, setComments] = useState([]);
  const [pageErrors, setPageErrors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const { formData, handleChange, resetForm } = useForm({
    body: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState([]);

  const fetchData = async () => {
    setIsLoading(true);

    try {
      const [postResponse, commentsResponse] = await Promise.all([
        api.get(`/posts/${postId}/`),
        api.get(`/posts/${postId}/comments/`),
      ]);

      setPost(postResponse.data);
      setComments(commentsResponse.data);
      setPageErrors([]);
    } catch (error) {
      setPageErrors(getErrorMessages(error));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [postId]);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();

    setFormErrors([]);
    setIsSubmitting(true);

    try {
      await api.post(`/posts/${postId}/comments/`, formData);
      await fetchData();
      resetForm();
    } catch (error) {
      setFormErrors(getErrorMessages(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCommentLike = async (commentId) => {
    try {
      const { data } = await api.post(`/posts/comments/${commentId}/like/`);

      setComments((prev) =>
        prev.map((comment) =>
          comment.id === commentId
            ? {
                ...comment,
                is_liked: data.is_liked,
                likes_count: data.likes_count,
              }
            : comment
        )
      );
    } catch {}
  };

  const handlePostLike = async () => {
    try {
      const { data } = await api.post(`/posts/${postId}/like/`);

      setPost((prev) => ({
        ...prev,
        is_liked: data.is_liked,
        likes_count: data.likes_count,
      }));
    } catch {}
  };

  if (isLoading) {
    return <PostDetailPageSkeleton />;
  }

  if (pageErrors.length > 0) {
    return <ErrorBox errors={pageErrors} />;
  }

  const handlePostDelete = async () => {
    if (!window.confirm("Delete this post?")) {
      return;
    }

    try {
      await api.delete(`/posts/${postId}/`);
      navigate("/posts/");
    } catch (error) {
      console.log(error);
    }
  };

  const handlePostSave = async () => {
    try {
      const { data } = await api.post(`/posts/${postId}/save/`);

      setPost((prev) => ({
        ...prev,
        is_saved: data.is_saved,
        saves_count: data.saves_count,
      }));
    } catch {}
  };

  return (
    <div className="d-flex flex-column">
      <PostMedia
        mediaUrl={post.media || DefaultPostImage}
        mediaType={post.media_type || (post.media ? "image" : "image")}
      />

      <PostActions
        post={post}
        handlePostLike={handlePostLike}
        handlePostDelete={handlePostDelete}
        handlePostSave={handlePostSave}
      />

      <PostInfo post={post} />

      <div className={`d-flex flex-column gap-3 ${styles.comments_section}`}>
        <CommentForm
          handleSubmit={handleCommentSubmit}
          handleChange={handleChange}
          formData={formData}
          isSubmitting={isSubmitting}
          formErrors={formErrors}
        />

        <CommentList
          comments={comments}
          onLike={handleCommentLike}
        />
      </div>
    </div>
  );
}
