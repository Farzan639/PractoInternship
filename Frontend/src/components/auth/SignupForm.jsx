// src/components/auth/SignupForm.jsx
import { Link } from "react-router-dom";

function SignupForm() {
  return (
    <form className="max-w-sm mx-auto bg-white p-6 rounded shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>

      <input
        type="text"
        placeholder="Full Name"
        className="w-full p-3 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
      />
      <input
        type="email"
        placeholder="Email"
        className="w-full p-3 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
      />
      <input
        type="password"
        placeholder="Password"
        className="w-full p-3 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
      />

      <button
        type="submit"
        className="w-full bg-yellow-400 text-black p-3 rounded font-semibold hover:bg-yellow-500 transition"
      >
        Sign Up
      </button>

      {/* Redirect text */}
      <p className="text-sm text-center mt-4 text-gray-600">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-600 hover:underline">
          Login
        </Link>
      </p>
    </form>
  );
}

export default SignupForm;
