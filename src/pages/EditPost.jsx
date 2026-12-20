import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { usePosts } from "../context/PostContext";
import { authFetch } from "../services/api";

function EditPost() {
  const { id } = useParams();

  const [post, setPost] = useState({
    title: "",
    body: "",
    imageUrl: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [previewURL, setPreviewURL] = useState(null);

  const [loading, setLoading] = useState(false);

  const { loadPosts, editPost, loadPostById } = usePosts();

  const navigate = useNavigate();

  useEffect(() => {
    loadPostById(id).then((post) => setPost(post));
  }, [id]);

  function handleOnChange(e) {
    const { name, value } = e.target;

    setPost((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleImageChange(e) {
    const file = e.target.files[0];

    console.log(file);
    if (!file) return;
    setImageFile(file);
    setPreviewURL(URL.createObjectURL(file));
  }

  async function uploadPostPhoto(postId, file) {
    const formData = new FormData();
    formData.append("photo", file);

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
      const editedPost = await editPost(id, post);

      if (imageFile && editedPost) {
        await uploadPostPhoto(editedPost.id, imageFile);
      }

      await loadPosts();
      navigate("/");
    } catch (err) {
      console.error("Failed to edit post");
    }
  }

  const currentImageUrl = previewURL || post.imageUrl;

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto p-4">
        <div className="text-center p-8 ">Loading..</div>
      </div>
    );
  }

  return (
    <>
      <div className="border border-gray-200 rounded-lg max-w-xl mx-auto my-4 p-6">
        <h1 className="text-2xl mb-4">Edit Post</h1>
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

          {currentImageUrl && (
            <img
              src={currentImageUrl}
              alt="Seleted Preview"
              width={200}
              height={200}
            />
          )}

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
            Edit Post
          </button>
        </form>
      </div>
    </>
  );
}

export default EditPost;
