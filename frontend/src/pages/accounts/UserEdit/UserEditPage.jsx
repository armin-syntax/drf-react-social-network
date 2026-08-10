import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "@/hooks/useForm";
import { useAuth } from "@/hooks/useAuth";
import api from "@/services/api";
import getErrorMessages from "@/utils/getErrorMessages";
import UserEditForm from "./components/UserEditForm";

export default function UserEditPage() {
  const { username } = useAuth();
  const navigate = useNavigate();
  const {
    formData,
    setFormData,
    handleChange,
  } = useForm({
    username: "",
    email: "",
    full_name: "",
    bio: "",
    avatar: "",
  });
  const [errors, setErrors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchUser = async () => {
    try {
      const { data } = await api.get(`/accounts/${username}/`);

      setFormData({
        username: data.username,
        email: data.email,
        full_name: data.full_name || "",
        bio: data.bio || "",
        avatar: data.avatar || "",
      });

      setErrors([]);
    } catch (error) {
      setErrors(getErrorMessages(error));
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    fetchUser();
  }, [username, setFormData]);

  const handleRemoveAvatar = async () => {
    try {
      await api.delete(`/accounts/${username}/delete-avatar/`);

      setFormData((prev) => ({
        ...prev,
        avatar: "",
      }));
    } catch (error) {
      setErrors(getErrorMessages(error));
    }
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  setErrors([]);
  setIsSubmitting(true);

  const data = new FormData();

  data.append("username", formData.username);
  data.append("email", formData.email);
  data.append("full_name", formData.full_name);
  data.append("bio", formData.bio);

  if (formData.avatar instanceof File) {
    data.append("avatar", formData.avatar);
  }

  try {
    await api.patch(`/accounts/${username}/`, data);

    navigate(`/accounts/${formData.username}/`, {
      replace: true,
    });
  } catch (error) {
    setErrors(getErrorMessages(error));
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <UserEditForm
      formData={formData}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
      handleRemoveAvatar={handleRemoveAvatar}
      errors={errors}
      isLoading={isLoading}
      isSubmitting={isSubmitting}
    />
  );
}
