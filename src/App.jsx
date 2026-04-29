import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./layout/Navbar";
import Footer from "./layout/Footer"; 
import Register from "./pages/Register";
import Hero from "./pages/Hero"; 
import Login from "./pages/Login";
import Dashbaord from "./pages/Dashbaord";
import Signout from "./components/Signout";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import Todo from "./pages/Todo";
import { useContext } from "react";
import { storeContext } from "./context/storecontext";

function App() {
  
 const { isAuth } = useContext(storeContext);
  return (
    <Router>
      <Navbar />
      <ToastContainer />
      <Routes>
        <Route path="/" element={ isAuth ? <Dashbaord /> : <Hero /> } />
        <Route path="/register" element={isAuth ? <Dashbaord /> : <Register />} />
        <Route path="/login" element={ isAuth ? <Login /> : <Login />} />
        <Route path="/dashbaord" element={isAuth ? <Dashbaord /> : <Login />} />
        <Route path="/signout" element={ isAuth ? <Signout /> : <Login />} />
        <Route path="/todo/:id" element={ isAuth ? <Todo /> : <Login />} />

      </Routes>
      <Footer />
    </Router>

  );
}

export default App;
