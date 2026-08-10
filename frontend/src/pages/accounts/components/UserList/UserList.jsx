import UserListSkeleton from "./skeletons/UserListSkeleton";
import UserCard from "../UserCard/UserCard";
import ErrorBox from "@/components/ErrorBox/ErrorBox";

export default function UserList({ users, isLoading, errors }) {
  if (errors && errors.length > 0) {
    return <ErrorBox errors={errors} />
  }
  
  if (isLoading) {
    return <UserListSkeleton />;
  }

  if (users.length === 0) {
    return (
      <div className="w-100 d-flex flex-column align-items-center justify-content-center fw-bold py-5">
        No users yet
      </div>
    );
  }

  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-2">
      {users.map((user) => (
        <div className="col" key={user.id}>
          <UserCard user={user} />
        </div>
      ))}
    </div>
  );
}
