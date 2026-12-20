import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { usePosts } from "../context/PostContext";
import { useAuth } from "../context/AuthContext";

function PostCard({
  id,
  title,
  author,
  description,
  imageUrl,
  likeCounts,
  showDetailsLink = true,
  initialIsSaved,
  initialIsLiked,
}) {
  const [isSaved, setIsSaved] = useState(initialIsSaved);
  const [isLiked, setIsLiked] = useState(initialIsLiked);
  const { isAuthenticated, user } = useAuth();
  const { toggleSave, deletePost, loadPosts, toggleLike } = usePosts();

  const navigate = useNavigate();

  async function handleSave() {
    setIsSaved(!isSaved);
    await toggleSave(id);
    await loadPosts();
  }

  async function handleLike() {
    setIsLiked(!isLiked);
    await toggleLike(id);
    await loadPosts();
  }

  async function handleDelete() {
    await deletePost(id);
    await loadPosts();
    if (!showDetailsLink) {
      navigate("/");
    }
  }

  return (
    <>
      <div className="bg-white border border-gray-300 rounded-lg p-5 mb-4">
        <div className="flex justify-between items-center mb-2">
          <p className="text-xs text-gray-500">Posted by {author.name}</p>
          {isAuthenticated && user.id === author.id && (
            <div className="flex gap-2 text-xs">
              <button
                onClick={() => navigate(`/edit-post/${id}`)}
                className="text-blue-500 font-medium hover:underline hover:cursor-pointer"
              >
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="text-red-500 font-medium hover:underline  hover:cursor-pointer"
              >
                Delete
              </button>
            </div>
          )}
        </div>

        <h2 className="text-md font-bold text-gray-900 mb-3">{title}</h2>

        {imageUrl && (
          <div>
            <img
              src={imageUrl}
              alt="Image"
              className="w-full h-90 object-cover"
            />
          </div>
        )}
        <p className="text-sm my-4">{description}</p>

        <div className="flex justify-between items-center py-3">
          <span className="text-sm">{likeCounts} likes</span>
          {showDetailsLink && (
            <Link to={`/posts/${id}`} className="text-sm hover:underline">
              See more
            </Link>
          )}
        </div>

        {isAuthenticated && (
          <div className="flex justify-between items-center">
            <button
              onClick={handleLike}
              className="text-center font-medium text-sm py-1.5 rounded text-gray-600 hover:cursor-pointer"
            >
              {isLiked ? "Liked" : "Like"}
            </button>
            <button
              onClick={() => navigate(`/posts/${id}`)}
              className="text-center font-medium text-sm py-1.5 rounded text-gray-600 hover:cursor-pointer"
            >
              Comment
            </button>
            <button
              onClick={handleSave}
              className="text-center font-medium text-sm py-1.5 rounded text-gray-600 hover:cursor-pointer"
            >
              {isSaved ? "Saved" : "Save"}
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default PostCard;
