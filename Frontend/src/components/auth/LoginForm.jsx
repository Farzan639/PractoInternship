// src/components/auth/LoginForm.jsx
import { Link } from "react-router-dom";

function LoginForm() {
  return (
    <form className="max-w-sm mx-auto bg-white p-6 rounded shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
      
      <input
        type="email"
        placeholder="Email"
        className="w-full p-3 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <input
        type="password"
        placeholder="Password"
        className="w-full p-3 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      
      <button
        type="submit"
        className="w-full bg-blue-600 text-white p-3 rounded font-semibold hover:bg-blue-700 transition"
      >
        Login
      </button>

      {/* Redirect text */}
      <p className="text-sm text-center mt-4 text-gray-600">
        Don&apos;t have an account?{" "}
        <Link to="/signup" className="text-blue-600 hover:underline">
          Sign up
        </Link>
      </p>
    </form>
  );
}

export default LoginForm;
