import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import api from "@/services/api";
import getErrorMessages from "@/utils/getErrorMessages";

import UserDeleteForm from "./components/UserDeleteForm";

export default function UserDeletePage() {
  const { username, logout } = useAuth();
  const navigate = useNavigate();

  const [confirmation, setConfirmation] = useState("");
  const [errors, setErrors] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isConfirmed = confirmation === username;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isConfirmed) {
      return;
    }

    setErrors([]);
    setIsSubmitting(true);

    try {
      await api.delete(`/accounts/${username}/`);

      logout();

      navigate("/", {
        replace: true,
      });
    } catch (error) {
      setErrors(getErrorMessages(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <UserDeleteForm
      username={username}
      confirmation={confirmation}
      setConfirmation={setConfirmation}
      isConfirmed={isConfirmed}
      handleSubmit={handleSubmit}
      errors={errors}
      isSubmitting={isSubmitting}
    />
  );
}
