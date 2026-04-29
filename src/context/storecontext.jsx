//storeContext.jsx

import { createContext, useEffect, useState } from "react";
export const storeContext = createContext();
import { toast } from "react-toastify";

import { jwtDecode } from "jwt-decode";

export const StoreProvider = ({ children }) => {
  //define your states/functions/data here
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [todos,setTodos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isAuth, setIsAuth] = useState(false);

  const token = localStorage.getItem("token");

  const apiurl = import.meta.env.VITE_TODO_BACKEND_URL;
  // 3. The "Auto-Logout" Logic
  useEffect(() => {
    const localToken = localStorage.getItem("token");
    // console.log("Checking token on app load:", localToken);

    if (!localToken) {
      setIsAuth(false);
      return;
    }

    try {
      const decoded = jwtDecode(localToken);
      const currentTime = Date.now() / 1000; // Convert to seconds

      if (decoded.exp < currentTime) {
        // Token is ALREADY expired
        setIsAuth(false);
        localStorage.removeItem("token");
        // console.log("Token expired on app load. Logging out.");
      } else {
        // Token is Valid
        setIsAuth(true);
        // Handle Roles

        // If your token has a name, set it here: setFullName(decoded.name);

        return;
      }
    } catch (error) {
      console.log("Invalid Token:", error);
      // logOut(false);
    }
  }, []); // Runs once on mount

    async function getAllTodos() {
    //fetch all books from backend
    try {
      setIsLoading(true);
      console.log(token);
      const response = await fetch(`${apiurl}/todo/all`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (!response.ok) {
        // toast.error(data.message[0].msg);
        console.log(data);
        setIsLoading(false);
        return;
      }
      setIsLoading(false);
      setTodos(data.todos);
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  }

  //exporting states/functions/data
  const contextObj = {
    isLoading,
    setIsLoading,
    apiurl,
    isAuth,
    setIsAuth,
    email,
    setEmail,
    password,
    setPassword,
    token,
    getAllTodos,
    todos,
  };
  return (
    <storeContext.Provider value={contextObj}>{children}</storeContext.Provider>
  );
};
