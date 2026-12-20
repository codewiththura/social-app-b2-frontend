import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { authFetch } from "../services/api";

function CommentSession({ postId }) {
  const [comments, setComments] = useState(null);
  const [loading, setLoading] = useState(false);
  const [commentBody, setCommentBody] = useState("");
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    async function fetchComments() {
      try {
        setLoading(true);
        const res = await fetch(
          `http://localhost:3000/posts/${postId}/comments`,
        );
        const data = await res.json();
        setComments(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchComments();
  }, [postId]);

  async function handleAddComment(e) {
    e.preventDefault();
    if (!commentBody) return;

    try {
      const res = await authFetch(
        `http://localhost:3000/posts/${postId}/comments`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ body: commentBody }),
        },
      );
      const newComment = await res.json();
      setComments((prev) => [...prev, newComment]);
      setCommentBody("");
    } catch (err) {
      console.error("Failed to add comment");
    }
  }

  return (
    <>
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-4">Comments</h2>
        {isAuthenticated && (
          <form
            className="space-y-3 mb-6 border-b border-gray-100 pb-6"
            onSubmit={handleAddComment}
          >
            <textarea
              rows={3}
              value={commentBody}
              onChange={(e) => setCommentBody(e.target.value)}
              placeholder="Write comments.."
              className="w-full border border-gray-100 rounded-md p-2 text-sm focus:outline-none focus:border-blue-600 pb-6"
            ></textarea>
            <button
              className="bg-blue-600 text-white px-4 py-2 text-sm font-medium hover:bg-blue-700"
              type="submit"
            >
              Submit Comment
            </button>
          </form>
        )}

        <div>
          {comments &&
            comments.map((comment) => (
              <div
                key={comment.id}
                className="border-b border-gray-100 pb-3 mb-3 last:border-b-0"
              >
                <p className="text-sm font-semibold  text-gray-800">
                  {comment.name}
                </p>
                <p className="text-sm text-gray-800">{comment.body}</p>
              </div>
            ))}
        </div>
      </div>
    </>
  );
}

export default CommentSession;
