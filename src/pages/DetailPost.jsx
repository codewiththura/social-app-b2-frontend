import { useEffect, useState } from "react";
import { useParams } from "react-router";
import PostCard from "../components/PostCard";
import CommentSession from "../components/CommentSession";
import { authFetch } from "../services/api";

function DetailPost() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    async function fetchPost() {
      try {
        setLoading(true);
        const res = await authFetch(`http://localhost:3000/posts/${id}`);
        const data = await res.json();
        setPost(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchPost();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto p-4">
        <div className="text-center p-8 ">Loading..</div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto p-4">
        <div className="text-center p-8 border border-dashed border-gray-300">
          No post to show
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="max-w-3xl mx-auto p-4">
        <PostCard
          id={post.id}
          title={post.title}
          author={post.author}
          description={post.body}
          imageUrl={post.imageUrl}
          likeCounts={post.likesCount}
          showDetailsLink={false}
          initialIsSaved={post.isSaved}
          initialIsLiked={post.isLiked}
        />
        <CommentSession postId={post.id} />
      </div>
    </>
  );
}

export default DetailPost;
