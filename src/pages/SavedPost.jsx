import PostCard from "../components/PostCard";
import { usePosts } from "../context/PostContext";

function SavedPost() {
  const { posts, loading } = usePosts();

  const savedPosts = posts.filter((p) => p.isSaved);

  if (loading) return <p>Loading..</p>;

  return (
    <>
      <div className="max-w-3xl mx-auto p-4">
        <div className="mb-4">
          <h1 className="text-lg text-gray-700 font-bold">Saved Posts</h1>
        </div>

        {savedPosts.length == 0 && (
          <div className="text-center p-8 border border-dashed border-gray-300">
            No saved posts found
          </div>
        )}

        {savedPosts.map((post) => (
          <PostCard
            id={post.id}
            key={post.id}
            title={post.title}
            author={post.author.name}
            description={post.body}
            imageUrl={post.imageUrl}
            likeCounts={post.likesCount}
            showDetailsLink={true}
            initialIsSaved={post.isSaved}
          />
        ))}
      </div>
    </>
  );
}

export default SavedPost;
