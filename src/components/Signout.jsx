// SignOut.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { storeContext } from "../context/storecontext";
import { toast } from "react-toastify";

function SignOut() {
  const { setIsAuth } = useContext(storeContext);
  const navigate = useNavigate();

  const handleSignOut = () => {
    // Clear authentication (example: localStorage / context)
    localStorage.removeItem("token"); // or your auth key
    setIsAuth(false);
    toast.success("You have been signed out successfully.");
    // Redirect to login page
    navigate("/");
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-black text-yellow-400 px-4">
      <h1 className="text-4xl font-bold text-orange-500 mb-6">Sign Out</h1>
      <p className="text-yellow-300 mb-6 text-center">
        Are you sure you want to sign out? You will need to log in again to access your todos.
      </p>
      <button
        onClick={handleSignOut}
        className="px-6 py-3 rounded bg-orange-500 text-black font-bold hover:bg-yellow-400 transition"
      >
        Yes, Sign Out
      </button>
      <button
        onClick={() => navigate("/dashbaord")}
        className="mt-4 px-6 py-3 rounded bg-gray-800 text-yellow-400 font-bold hover:bg-gray-700 transition"
      >
        Cancel
      </button>
    </div>
  );
}

export default SignOut;