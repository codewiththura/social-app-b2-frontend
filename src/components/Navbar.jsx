import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="bg-white border-b border-gray-300">
      <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">
          Social App
        </Link>
        <div className="flex items-center gap-2">
          <Link
            to="/"
            className="text-gray-700 px-3 py-2 text-sm font-medium hover:text-gray-900"
          >
            Home
          </Link>
          {isAuthenticated ? (
            <>
              <Link
                to="/saved"
                className="text-gray-500 text-sm hover:text-gray-800 mr-4"
              >
                Saved
              </Link>
              <Link
                to="/create-post"
                className="bg-blue-500 text-white px-3 py-1.5 text-sm font-medium hover:bg-blue-700"
              >
                Create Post
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-gray-700 px-3 py-2 text-sm font-medium hover:text-gray-900"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-blue-500 text-white px-3 py-1.5 text-sm font-medium hover:bg-blue-700"
              >
                Register
              </Link>
            </>
          )}

          {isAuthenticated && (
            <>
              <div className="flex items-center gap-2 pl-3">
                <img
                  src={user.avaterUrl}
                  alt={user.name}
                  className="w-8 h-8 rounded-full object-cover border border-gray-300"
                />
                <span>{user.username}</span>
                <button
                  onClick={async () => {
                    await logout();
                    navigate("/");
                  }}
                  className="text-sm text-red-500 ml-3 hover:cursor-pointer"
                >
                  Logout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
