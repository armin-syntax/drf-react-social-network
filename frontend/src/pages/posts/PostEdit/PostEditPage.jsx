import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "@/hooks/useForm";
import api from "@/services/api";
import getErrorMessages from "@/utils/getErrorMessages";
import PostEditForm from "./components/PostEditForm";

export default function PostEditPage() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const {
    formData,
    setFormData,
    handleChange,
  } = useForm({
    description: "",
  });
  const [post, setPost] = useState(null);
  const [errors, setErrors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchPost = async () => {
    try {
      const { data } = await api.get(`/posts/${postId}/`);

      setPost(data);
      setFormData({
        description: data.description || "",
      });

      setErrors([]);
    } catch (error) {
      setErrors(getErrorMessages(error));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPost();
  }, [postId, setFormData]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors([]);
    setIsSubmitting(true);

    try {
      await api.patch(`/posts/${postId}/`, {
        description: formData.description,
      });

      navigate(`/posts/${postId}/`, {
        replace: true,
      });
    } catch (error) {
      setErrors(getErrorMessages(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PostEditForm
      post={post}
      formData={formData}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
      isLoading={isLoading}
      isSubmitting={isSubmitting}
      errors={errors}
    />
  );
}
