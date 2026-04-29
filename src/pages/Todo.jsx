import { useParams } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import { storeContext } from "../context/storecontext";
import Loading from "../layout/Loading";

function Todo() {
  const { id } = useParams(); // ✅ fixed

  const [isDone, setIsDone] = useState(false);
  const [todo, setTodo] = useState({});

  const { apiurl, token, isLoading, setIsLoading } =
    useContext(storeContext);

  async function fetchOneTodo() {
    try {
      setIsLoading(true);

      const response = await fetch(`${apiurl}/todo/single/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        console.log(data);
        setIsLoading(false);
        return;
      }

      setTodo(data.todo);
      setIsDone(data.todo.isCompleted); // ✅ sync with DB
      setIsLoading(false);

    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchOneTodo();
  }, []);

  // ✅ show loader
  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 bg-black">

      <div className="max-w-3xl w-full text-white shadow-lg rounded-lg p-8 border border-gray-800">

        <div className="mb-4 font-bold text-center">
          <h1 className="text-3xl text-orange-400">YOUR TODO</h1>
        </div>

        <h2 className="text-2xl font-extrabold tracking-tight text-orange-400 sm:text-3xl text-center">
          Title: {todo.title}
        </h2>

        <p className="mt-4 text-gray-300 text-center">
          Description: {todo.description}
        </p>

        <div className="mt-6 text-center space-y-2">
          <p className="text-gray-300">
            Due Date: {todo.dueDate}
            
          </p>

          <p className="text-gray-300">
            Category: {todo.category?.name || "No category"}
          </p>
        </div>

        {/* STATUS BUTTON */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => setIsDone(!isDone)}
            className={
              isDone
                ? "bg-yellow-400 text-black px-6 py-2 rounded font-bold"
                : "bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded font-bold"
            }
          
          >
            {isDone ? "Done ✅" : "Pending ⏳ (Click when done)"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default Todo;