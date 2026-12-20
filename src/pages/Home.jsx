import { useState } from "react";
import PostCard from "../components/PostCard";
import { usePosts } from "../context/PostContext";

function Home() {
  const [keyword, setKeyword] = useState("");
  const { posts, loading } = usePosts();

  const filteredPosts = posts.filter((post) => {
    const search = keyword.toLocaleLowerCase();
    const title = post.title.toLocaleLowerCase();
    const body = post.body.toLocaleLowerCase();
    return title.includes(search) || body.includes(search);
  });

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <div className="max-w-3xl mx-auto p-4">
        <div className="relative w-full mb-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            className="w-6 h-6 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          >
            <path d="M0 0h24v24H0z" fill="none" />
            <g fill="none">
              <path
                fill="currentColor"
                d="M17.8 10.26a7.61 7.61 0 1 1-15.23 0a7.61 7.61 0 0 1 15.22 0"
                opacity=".2"
              />
              <path
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="m15.68 15.63l5.7 5.7M17.8 10.26a7.6 7.6 0 0 1-7.62 7.6a7.61 7.61 0 1 1 7.61-7.6"
              />
            </g>
          </svg>

          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 pl-12 pr-10 text-sm focus:outline-none focus:border-blue-500"
          />
        </div>

        {filteredPosts.length === 0 ? (
          <div className="text-center p-8 border border-dashed border-gray-300">
            No posts found
          </div>
        ) : (
          filteredPosts.map((post) => (
            <PostCard
              id={post.id}
              key={post.id}
              title={post.title}
              author={post.author}
              description={post.body}
              imageUrl={post.imageUrl}
              likeCounts={post.likesCount}
              showDetailsLink={true}
              initialIsSaved={post.isSaved}
              initialIsLiked={post.isLiked}
            />
          ))
        )}
      </div>
    </>
  );
}
export default Home;
