import { useState, useEffect } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import api from "@/services/api";
import getErrorMessages from "@/utils/getErrorMessages";

import SearchForm from "@/components/SearchForm/SearchForm";
import UserList from "../components/UserList/UserList";

export default function UserRelationListPage() {
  const { username } = useParams();
  const location = useLocation();

  const endpoint = location.pathname.endsWith("/followers/")
    ? "followers"
    : "following";

  const [users, setUsers] = useState([]);
  const [errors, setErrors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUsers = async (query = "") => {
    setIsLoading(true);
    setErrors([]);

    try {
      const { data } = await api.get(
        `/accounts/${username}/${endpoint}/`,
        {
          params: query ? { search: query } : {},
        }
      );

      setUsers(data);
    } catch (error) {
      setErrors(getErrorMessages(error));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [username, endpoint]);

  const handleSearch = (query) => {
    fetchUsers(query);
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
