import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";

function Register() {
  const { register } = useAuth();

  const [profile, setProfile] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function handleOnChange(e) {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const user = await register(
        profile.name,
        profile.username,
        profile.email,
        profile.password,
      );
      navigate("/login");
    } catch (err) {
      console.log(err);
      setError(err);
    }
  }

  return (
    <>
      <div className="max-w-md mx-auto my-19 p-6">
        <h1 className="text-2xl font-bold text-gray-900">Create an account</h1>
        <p className="text-sm text-gray-500 mb-6">Join our community</p>

        {error && <p className="text-red-500 text-xs py-4">{error.message}</p>}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            type="text"
            placeholder="John"
            name="name"
            value={profile.name}
            onChange={handleOnChange}
            className="w-full border border-gray-300 rounded-md text-sm p-2.5"
          />
          <label>Username</label>
          <input
            type="text"
            placeholder="john123"
            name="username"
            value={profile.username}
            onChange={handleOnChange}
            className="w-full border border-gray-300 rounded-md text-sm p-2.5"
          />
          <label>Email Address</label>
          <input
            type="email"
            placeholder="example@gmail.com"
            name="email"
            value={profile.email}
            onChange={handleOnChange}
            className="w-full border border-gray-300 rounded-md text-sm p-2.5"
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            value={profile.password}
            onChange={handleOnChange}
            placeholder="******"
            className="w-full border border-gray-300 rounded-md text-sm p-2.5"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2.5 text-sm cursor-pointer"
          >
            Register
          </button>
        </form>
      </div>
    </>
  );
}

export default Register;
