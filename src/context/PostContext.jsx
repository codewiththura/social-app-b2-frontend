import { createContext, useContext, useEffect, useState } from "react";
import { API_URL, authFetch } from "../services/api";

const PostContext = createContext(null);

export function PostProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadPosts() {
    try {
      const res = await authFetch(`${API_URL}/posts`);
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPosts();
  }, []);

  async function loadPostById(id) {
    try {
      const res = await authFetch(`${API_URL}/posts/${id}`);
      const post = await res.json();
      return post;
    } catch (err) {
      console.error(err);
    }
  }

  async function toggleSave(id) {
    try {
      const res = await authFetch(`${API_URL}/posts/${id}/save`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      const savedPost = await res.json();
      return savedPost;
    } catch (err) {
      console.error(err);
    }
  }

  async function toggleLike(id) {
    try {
      const res = await authFetch(`${API_URL}/posts/${id}/like`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      const likedPost = await res.json();
      // setPosts((prev) =>
      //   prev.map((post) => (post.id === id ? likedPost : post)),
      // );
      return likedPost;
    } catch (err) {
      console.error(err);
    }
  }

  async function createPost(postData) {
    try {
      const res = await authFetch(`${API_URL}/posts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });
      const newPost = await res.json();
      return newPost;
    } catch (err) {
      console.error("Failed to create post");
    }
  }

  async function editPost(id, updatePost) {
    try {
      const res = await authFetch(`${API_URL}/posts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatePost),
      });
      const newPost = await res.json();
      return newPost;
    } catch (err) {
      console.error("Failed to edit post");
    }
  }

  async function deletePost(id) {
    try {
      const res = await authFetch(`${API_URL}/posts/${id}`, {
        method: "DELETE",
      });
      const result = await res.json();
      console.log(result);
    } catch (err) {
      console.error("Failed to delete post");
    }
  }

  const value = {
    posts,
    loading,
    loadPosts,
    deletePost,
    editPost,
    createPost,
    toggleSave,
    loadPostById,
    toggleLike,
  };

  return (
    <>
      <PostContext.Provider value={value}>{children}</PostContext.Provider>
    </>
  );
}

export function usePosts() {
  return useContext(PostContext);
}
