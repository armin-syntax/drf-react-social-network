import { useState, useEffect } from "react";
import api from "@/services/api";
import getErrorMessages from "@/utils/getErrorMessages";

import SearchForm from "@/components/SearchForm/SearchForm";
import UserList from "../components/UserList/UserList";

export default function UserListPage() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errors, setErrors] = useState([]);

  const fetchUsers = async (query = "") => {
    setIsLoading(true);
    setErrors([]);

    try {
      const { data } = await api.get("/accounts/", {
        params: query ? { search: query } : {},
      });

      setUsers(data);
    } catch (error) {
      setErrors(getErrorMessages(error));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSearch = (query) => {
    fetchUsers(query);
  };

  return (
    <div className="d-flex flex-column gap-4">
      <SearchForm
        placeholder="Search user..."
        onSearch={handleSearch}
      />

      <UserList
        users={users}
        isLoading={isLoading}
        errors={errors}
      />
    </div>
  );
}
