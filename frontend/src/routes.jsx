import UserListPage from "./pages/accounts/UserList/UserListPage";
import UserRegisterPage from "./pages/accounts/UserRegister/UserRegisterPage";
import UserLoginPage from "./pages/accounts/UserLogin/UserLoginPage";
import UserProfilePage from "./pages/accounts/UserProfile/UserProfilePage";
import UserEditPage from "./pages/accounts/UserEdit/UserEditPage";
import UserDeletePage from "./pages/accounts/UserDelete/UserDeletePage";
import UserRelationListPage from "./pages/accounts/UserRelationList/UserRelationListPage";
import PostListPage from "./pages/posts/PostList/PostListPage";
import PostCreatePage from "./pages/posts/PostCreate/PostCreatePage";
import PostDetailPage from "./pages/posts/PostDetail/PostDetailPage";
import PostEditPage from "./pages/posts/PostEdit/PostEditPage";
import SavedPostListPage from "./pages/posts/SavedPosts/SavedPostsPage";
import NotificationListPage from "./pages/NotificationList/NotificationListPage";
import SettingsPage from "./pages/Settings/SettingsPage";
import MessageListPage from "./pages/messages/MessageList/MessageListPage";
import ChatPage from "./pages/messages/ChatPage/ChatPage";

const routes = [
  { path: "/accounts/login/", element: <UserLoginPage />, isAnonymous: true },
  { path: "/accounts/register/", element: <UserRegisterPage />, isAnonymous: true },

  { path: "/", element: <PostListPage /> },

  { path: "/accounts/", element: <UserListPage /> },
  { path: "/accounts/:username/", element: <UserProfilePage /> },
  { path: "/accounts/:username/followers/", element: <UserRelationListPage /> },
  { path: "/accounts/:username/following/", element: <UserRelationListPage /> },

  { path: "/settings/", element: <SettingsPage /> },
  { path: "/settings/edit-account/", element: <UserEditPage /> },
  { path: "/settings/delete-account/", element: <UserDeletePage /> },

  { path: "/posts/", element: <PostListPage /> },
  { path: "/posts/new-post/", element: <PostCreatePage /> },
  { path: "/posts/:postId/", element: <PostDetailPage /> },
  { path: "/posts/:postId/edit/", element: <PostEditPage /> },

  { path: "/notifications/", element: <NotificationListPage /> },

  { path: "/messages/", element: <MessageListPage /> },
  { path: "/messages/:id/", element: <ChatPage /> },

  { path: "/me/saved-posts/", element: <SavedPostListPage /> },
];

export default routes;
