import { useState, useContext } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";
import { storeContext } from "../context/storecontext";
import { toast } from "react-toastify";
import Loading from "../layout/Loading";

function Login() {

  const navigate = useNavigate();
  const { isLoading, setIsLoading, email, setEmail, password, setPassword, apiurl,setIsAuth,token,setToken } = useContext(storeContext);
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  // loginUser function to handle user login

 async function loginUser() {
    try {
      setIsLoading(true);
      const response = await fetch(`${apiurl}/auth`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message[0].msg);
        toast.error(data.message);
        setIsLoading(false);
        return;
      }

         //save token to local storage
           //save token to local storage
      localStorage.setItem("token", data.token);
      setIsAuth(true);

      navigate("/dashbaord");
      toast.success("Login successful!");

      // Reset form fields
      setIsLoading(false);
      setEmail("");
      setPassword("");
         
        } 
        catch (error) {
      console.error(error);
      toast.error(" An error occurred during login,,put your correct email and password.");
          setIsLoading(false);
        }
  }
// submit handler to handle form submission
  function handleSubmit(e) {
    e.preventDefault();
    loginUser();
  } 


  if (isLoading) {
    return <Loading />;
  }

    


  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">

      <div className="w-full max-w-md bg-gray-900 rounded-xl shadow-lg p-8">

        <h2 className="text-3xl font-bold text-center text-orange-500">
          Login
        </h2>

        <p className="text-gray-400 text-center al mt-2">
          Welcome back to your Todo App
  
        </p>

        <form
          onSubmit={handleSubmit} className="mt-6 space-y-5">

          {/* Email */}
          <div>
            <label className="block text-sm text-yellow-400 mb-1">
              Email
            </label>

            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              name={"email"}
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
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

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-orange-500 text-black font-semibold py-2 rounded-lg hover:bg-yellow-400 transition duration-300"
          >
            Login
          </button>

        </form>

        {/* Register Link */}
        <p className="text-center text-gray-400 mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-orange-500 hover:text-yellow-400 font-semibold"
          >
            Register
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Login;