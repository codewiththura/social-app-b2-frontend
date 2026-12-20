import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import { PostProvider } from "./context/PostContext";
import Login from "./pages/Login";
import { AuthProvider } from "./context/AuthContext";
import DetailPost from "./pages/DetailPost";
import SavedPost from "./pages/SavedPost";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost";
import ProtectedRoute from "./components/ProtectedRoute";
import Register from "./pages/Register";

function App() {
  return (
    <>
      <AuthProvider>
        <PostProvider>
          <BrowserRouter>
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />}></Route>
              <Route
                path="/create-post"
                element={
                  <ProtectedRoute>
                    <CreatePost />
                  </ProtectedRoute>
                }
              ></Route>
              <Route
                path="/edit-post/:id"
                element={
                  <ProtectedRoute>
                    <EditPost />
                  </ProtectedRoute>
                }
              ></Route>
              <Route path="/login" element={<Login />}></Route>
              <Route path="/register" element={<Register />}></Route>
              <Route path="/posts/:id" element={<DetailPost />}></Route>
              <Route
                path="/saved"
                element={
                  <ProtectedRoute>
                    <SavedPost />
                  </ProtectedRoute>
                }
              ></Route>
            </Routes>
          </BrowserRouter>
        </PostProvider>
      </AuthProvider>
    </>
  );
}

export default App;
