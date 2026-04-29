import { useState, useContext } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";
import { storeContext } from "../context/storecontext";
import { toast } from "react-toastify";
import Loading from "../layout/Loading";

function Register() {
  const navigate = useNavigate();
  const {
    isLoading,
    setIsLoading,
    email,
    setEmail,
    password,
    setPassword,
    apiurl,
  } = useContext(storeContext);
  const [showPassword, setShowPassword] = useState(false);

   // registerUser function to handle user registration 
  async function registerUser() {
    try {
      setIsLoading(true)
      const response = await fetch(`${apiurl}/user/create`,{// send a POST request to the server
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),// send the email and password in the request body
      });
      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message[0].msg);
        toast.error(data.message);
        setIsLoading(false);
        return;
      } 
      toast.success("Registration successful! Please login to continue.");
    
    
      // Reset form fields
      setIsLoading(false);
      setEmail("");
      setPassword("");
      clearInput();
      

      


      // Redirect to login page after successful registration
      navigate("/login");

    } catch (error) {
      console.log(error);
      setIsLoading(false);
      // toast.error("An error occurred. Please try again.");
    }
  }
  function summitHandler(e) {
    e.preventDefault();// prevent the form from submitting
    registerUser();// call the registerUser function to handle the registration
    
  }
  const togglePassword = () => {
    setShowPassword(!showPassword);// toggle the showPassword state
  };
  //   const [isLoading, setIsLoading] = useState(false);
  
  function clearInput() {
    setEmail("");
    setPassword("");
  }
  
  if (isLoading) {
    return <Loading />;// show the loading spinner
  }


  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <div className="w-full max-w-md bg-gray-900 rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-center text-orange-500">
          Register
        </h2>

        <p className="text-gray-400 text-center mt-2">
          Create your Todo account
        </p>

        <form onSubmit={summitHandler} className="mt-6 space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm text-yellow-400 mb-1">Email</label>

            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              required
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded-lg bg-black border border-gray-700 text-white focus:outline-none focus:border-orange-500"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label className="block text-sm text-yellow-400 mb-1">
              Password
            </label>

            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              className="w-full px-4 py-2 pr-10 rounded-lg bg-black border border-gray-700 text-white focus:outline-none focus:border-orange-500"
            />

            <button
              type="button"
              onClick={togglePassword}
              className="absolute right-3 top-9 text-gray-400 hover:text-yellow-400"
            >
              {showPassword ? "🙈" : "👁"}
            </button>
          </div>

        

          {/* Register Button */}
          <button
            type="submit"
            className="w-full bg-orange-500 text-black font-semibold py-2 rounded-lg hover:bg-yellow-400 transition duration-300"
          >
            Register
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-gray-400 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-orange-500 hover:text-yellow-400 font-semibold"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
