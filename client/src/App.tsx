import React, { lazy } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import Layout from "./components/common/Layout";
import ProtectedRoute from "./components/auth/ProtectedRoute";

// The front page ships in the first download; every other page, and the
// editors and Markdown/highlighting code they carry, loads when visited.
// Public Pages
import HomePage from "./pages/home/HomePage";
const LoginPage = lazy(() => import("./pages/auth/LoginPage"));
const RegisterPage = lazy(() => import("./pages/auth/RegisterPage"));
const OAuthCallbackPage = lazy(() => import("./pages/auth/OAuthCallbackPage"));
const PostDetailPage = lazy(() => import("./pages/post/PostDetailPage"));
const SearchPage = lazy(() => import("./pages/search/SearchPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

// Protected Pages
const CreatePostPage = lazy(() => import("./pages/post/CreatePostPage"));
const ProfilePage = lazy(() => import("./pages/user/ProfilePage"));
const EditProfilePage = lazy(() => import("./pages/user/EditProfilePage"));
const EditPostPage = lazy(() => import("./pages/post/EditPostPage"));
const UsersPage = lazy(() => import("./pages/user/DiscoverUsers"));

function App() {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Layout />}>
              {/* Public Routes */}
              <Route index element={<HomePage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />
              <Route path="auth/callback" element={<OAuthCallbackPage />} />
              <Route path="post/:postId" element={<PostDetailPage />} />
              <Route path="user/:userId" element={<ProfilePage />} />
              <Route path="search" element={<SearchPage />} />
              <Route path="tag/:tagName" element={<SearchPage />} />

              {/* Protected Routes */}
              <Route
                path="create-post"
                element={
                  <ProtectedRoute>
                    <CreatePostPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="users"
                element={
                  <ProtectedRoute>
                    <UsersPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="edit-post/:postId"
                element={
                  <ProtectedRoute>
                    <EditPostPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="profile"
                element={
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="profile/edit"
                element={
                  <ProtectedRoute>
                    <EditProfilePage />
                  </ProtectedRoute>
                }
              />

              {/* Catch all route */}
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
