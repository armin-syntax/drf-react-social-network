import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "@/hooks/useForm";
import { useAuth } from "@/hooks/useAuth";
import api from "@/services/api";
import LoginForm from "./components/LoginForm";
import getErrorMessages from "@/utils/getErrorMessages";

export default function UserLoginPage() {
  const { formData, handleChange } = useForm({
    username: "",
    password: ""
  });
  const { login } = useAuth();
  const [errors, setErrors] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors([]);
    setIsSubmitting(true);

    try {
      const { data } = await api.post("/token/",
        {
          username: formData.username,
          password: formData.password,
        }
      );

      login({
        accessToken: data.access,
        refreshToken: data.refresh,
        username: formData.username,
      });

      navigate("/", { replace: true });
    } catch (error) {
        setErrors(getErrorMessages(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <LoginForm
        handleSubmit={handleSubmit}
        handleChange={handleChange}
        formData={formData}
        isSubmitting={isSubmitting}
        errors={errors}
      />
    </>
  );
}
