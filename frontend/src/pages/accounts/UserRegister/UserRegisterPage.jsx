import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "@/hooks/useForm";
import api from "@/services/api";
import getErrorMessages from "@/utils/getErrorMessages";

import UserRegisterForm from "./components/UserRegisterForm";

export default function UserRegisterPage() {
  const { formData, handleChange } = useForm({
    username: "",
    email: "",
    fullName: "",
    password: "",
    confirmPassword: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState([]);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors([]);
    setIsSubmitting(true);

    try {
      await api.post('/accounts/',
        {
          username: formData.username,
          email: formData.email,
          full_name: formData.fullName,
          password: formData.password,
          confirm_password: formData.confirmPassword
        }
      );

      navigate('/accounts/login/', { replace: true });
    } catch (error) {
        setErrors(getErrorMessages(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <UserRegisterForm
      handleSubmit={handleSubmit}
      handleChange={handleChange}
      formData={formData}
      isSubmitting={isSubmitting}
      errors={errors}
    />
  );
}
