import { useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { useContext } from "react";
import { storeContext } from "../context/storecontext";


function Navbar() {
  const { isAuth, setIsAuth,role,setRole} = useContext(storeContext);
  const [isOpen, setIsOpen] = useState(false);

   

    const toggleMenu = () => {
      if (isOpen) {
        setIsOpen(false);
      } else {
        setIsOpen(true);
      }
    };


  return (
    <nav className="bg-black px-2 sm:px-4 py-2.5 fixed w-full z-20 top-0 left-0 border-b border-orange-500">
      <div className="container flex flex-wrap justify-between items-center mx-auto">
        <Link to="/" className="flex items-center">
          <img
 src="https://cdn-icons-png.flaticon.com/512/8655/8655459.png"
  className="mr-3 h-6 sm:h-9"
  alt="Todo Logo"
          />
          <span className="self-center text-xl font-semibold whitespace-nowrap text-orange-500">
            TodoApp
          </span>
        </Link>
        <button
      
          data-collapse-toggle="navbar-default"
          type="button"
          className="inline-flex items-center p-2 ml-3 text-sm text-orange-400 rounded-lg md:hidden hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
          aria-controls="navbar-default"
          aria-expanded="false"
          onClick={toggleMenu}
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-6 h-6"
            aria-hidden="true"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
              clipRule="evenodd"
            ></path>
          </svg>
        </button>
        <div
          
          className={`w-full md:block md:w-auto ${isOpen ? "block" : "hidden"}`}
          id="navbar-default"
        >
          <ul className="flex flex-col mt-4 md:flex-row md:space-x-8 md:mt-0 md:text-sm md:font-medium">
            <li className="px-4 py-2 text-orange-400 hover:bg-gray-800">
              <Link to="/"
                onClick={() => {
                    setIsOpen(false);
                  }
                }
            
              >Home</Link>
            </li>
            {isAuth ? (


            <>
              <li className="px-4 py-2 text-orange-400 hover:bg-gray-800">
                  <Link to="/dashbaord"
                    onClick={() => {
                        setIsOpen(false);
                      }
                    }
                  >Dashboard</Link>
              </li>
            

            <li className="px-4 py-2 text-orange-400 hover:bg-gray-800">
                  <Link to="/signout"
                  onClick={() => {
                        setIsOpen(false);
                      }
                    }
                  >Sign out</Link>
                </li>
              </>):(
            <>

            <li className="px-4 py-2 text-orange-400 hover:bg-gray-800">
                    <Link to="/login"
                    
                     onClick={() => {
                        setIsOpen(false);
                      }
                    }
                    >Login</Link>
            </li>

            <li className="px-4 py-2 text-orange-400 hover:bg-gray-800">
                    <Link to="/register"
                     onClick={() => {
                        setIsOpen(false);
                      }
                    }
                    
                    >Register</Link>
              </li>
              </>
            )}

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar