import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "@/hooks/useForm";
import { useAuth } from "@/hooks/useAuth";
import api from "@/services/api";
import getErrorMessages from "@/utils/getErrorMessages";
import PostCreateForm from "./components/PostCreateForm/PostCreateForm";

export default function PostCreatePage() {
  const { formData, handleChange } = useForm({
    media: "",
    description: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState([]);
  const navigate = useNavigate();
  const { username } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors([]);
    setIsSubmitting(true);

    const data = new FormData();
    data.append('media', formData.media);
    data.append('description', formData.description);

    try {
      await api.post("/posts/", data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        }
      });

      navigate(`/accounts/${username}/`, { replace: true });
    } catch (error) {
      setErrors(getErrorMessages(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PostCreateForm
      handleSubmit={handleSubmit}
      handleChange={handleChange}
      formData={formData}
      isSubmitting={isSubmitting}
      username={username}
      errors={errors}
    />
  );
};
