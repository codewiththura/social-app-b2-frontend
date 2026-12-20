import { useState } from "react";
import { useNavigate } from "react-router";
import { usePosts } from "../context/PostContext";
import { authFetch } from "../services/api";

function CreatePost() {
  const [post, setPost] = useState({
    title: "",
    body: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [previewURL, setPreviewURL] = useState(null);

  const { loadPosts, createPost } = usePosts();

  const navigate = useNavigate();

  function handleOnChange(e) {
    const { name, value } = e.target;

    setPost((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleImageChange(e) {
    const file = e.target.files[0];
    setImageFile(file);
    setPreviewURL(URL.createObjectURL(file));
  }

  async function uploadPostPhoto(postId) {
    const formData = new FormData();
    formData.append("photo", imageFile);

    try {
      const res = await authFetch(
        `http://localhost:3000/posts/${postId}/photo`,
        {
          method: "POST",
          body: formData,
        },
      );
      const result = await res.json();
      return result;
    } catch (err) {
      console.error("Failed to add photo");
    }
  }

  async function handleOnSumit(e) {
    e.preventDefault();

    try {
      const newPost = await createPost(post);

      if (imageFile && newPost) {
        await uploadPostPhoto(newPost.id);
      }

      await loadPosts();
      navigate("/");
    } catch (err) {
      console.error("Failed to add post");
    }
  }

  return (
    <>
      <div className="border border-gray-200 rounded-lg max-w-xl mx-auto my-4 p-6">
        <h1 className="text-2xl mb-4">Create Post</h1>
        <form className="space-y-4" onSubmit={handleOnSumit}>
          <label className="text-sm mb-1 block">Post Title</label>
          <input
            className="w-full border border-gray-200 rounded-md p-3 text-sm"
            type="text"
            value={post.title}
            onChange={handleOnChange}
            name="title"
          />

          <label className="text-sm mb-1 block">Image</label>
          <input
            type="file"
            className="w-full border border-gray-200 rounded-md p-3 text-sm"
            onChange={handleImageChange}
          />

          {previewURL && <img src={previewURL} alt="Seleted Preview" />}

          <label className="text-sm mb-1 block">Post Content</label>
          <textarea
            className="w-full border border-gray-200 rounded-md p-3 text-sm"
            value={post.body}
            onChange={handleOnChange}
            name="body"
          ></textarea>
          <button
            className="bg-blue-600 text-white px-4 py-2 text-sm hover:bg-blue-700"
            type="submit"
          >
            Publish Post
          </button>
        </form>
      </div>
    </>
  );
}

export default CreatePost;
