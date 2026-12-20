import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";

function Login() {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const user = await login(email, password);
      navigate("/");
    } catch (err) {
      console.log(err);
      setError(err);
    }
  }

  return (
    <>
      <div className="max-w-md mx-auto my-19 p-6">
        <h1 className="text-2xl font-bold text-gray-900">Welcome Back</h1>
        <p className="text-sm text-gray-500 mb-6">Log in to your account</p>

        {error && <p className="text-red-500 text-xs py-4">{error.message}</p>}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="example@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-md text-sm p-2.5"
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="******"
            className="w-full border border-gray-300 rounded-md text-sm p-2.5"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2.5 text-sm cursor-pointer"
          >
            Login
          </button>
        </form>
      </div>
    </>
  );
}

export default Login;
