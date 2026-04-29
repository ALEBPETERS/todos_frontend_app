import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { storeContext } from "../context/storecontext";
import { toast } from "react-toastify";
import Loading from "../layout/Loading";

function Dashbaord() {
  const [editMode, setEditMode] = useState(false);
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");

  const { getAllTodos, todos, apiurl, token, isLoading, setIsLoading } =
    useContext(storeContext);
  
  const [isDone, setIsDone] = useState(false);
  
  const [todo,setTodo] = useState({});
  const [todoId, setTodoId] = useState("");



  async function deleteTodo(id) {
    try {
      setIsLoading(true);
      const response = await fetch(`${apiurl}/todo/delete/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message);
        console.log(data);
        setIsLoading(false);
        return;
      } else {
        //clear input

        await getAllTodos();
        toast.success("Todo deleted successfully!");
        setIsLoading(false);
      }
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  }




  

    async function updateTodo() {
    //fetch all books from backend
    try {
      setIsLoading(true);
      console.log(token);
      const response = await fetch(`${apiurl}/todo/update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify({
          title: title,
          description: description,
          dueDate: new Date(dueDate).toISOString(),
          categoryId: Number(categoryId),
          todoId: Number(todoId),
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message);
        console.log(data);
        setIsLoading(false);

        return;
      }

      //clear input
      clearInput();

      setEditMode(false);

      // if response is ok, After successful update, fetch the updated list of books
      await getAllTodos();
      toast.success("Todo updated successfully!");
      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
  }

  
  
  async function createtodo() {
    try {
      setIsLoading(true);
      console.log(token);

      const response = await fetch(`${apiurl}/todo/create`, {
        method: "post",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: title,
          dueDate: new Date(dueDate).toISOString(),
          description: description,
          categoryId: Number(categoryId),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message);
        setIsLoading(false);
        return;
      }

      await getAllTodos();
      toast.success("Todo created successfully!");
      clearInput();
      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
  }
// clear input
  function  clearInput(){
    setTitle("");
    setDueDate("");
    setDescription("");
    setCategoryId("");
  } 

  useEffect(() => {
    getAllTodos();
  }, []);

  function submitHandler(e) {
    e.preventDefault();
    createtodo();
  }

  if (isLoading) {
    return <Loading />;
  }
   // if isDone is true, set isDone to false, else set isDone to true


  return (
    <div className="container mx-auto mt-20">
      <h1 className="text-3xl font-bold text-black">Dashboard</h1>

      <form
        onSubmit={editMode ? updateTodo : submitHandler}
        className="bg-black text-white shadow-md mt-14 rounded px-8 pt-6 pb-8 mb-4 mx-auto w-1/2"
      >
        <h2 className="text-2xl font-bold mb-4 text-orange-400">Add Todo</h2>

        <div className="mb-4">
          <label className="block text-sm font-bold mb-2">Title</label>
          <input
            className="shadow border rounded w-full py-2 px-3 text-White"
            type="text"
            placeholder="Enter title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

<div className="mb-4">
  <label className="block text-sm font-bold mb-2">Due Date</label>

  <input
    className="shadow border rounded w-full py-2 px-3 text-white"
    type="date"
    value={dueDate ? dueDate.split("T")[0] : ""}
    onChange={(e) => setDueDate(e.target.value)}
    required
  />
</div>

        <div className="mb-4">
          <label className="block text-sm font-bold mb-2">Description</label>
          <textarea
            className="shadow border rounded w-full py-2 px-3 text-white"
            placeholder="Enter description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          ></textarea>
        </div>

      

        <div className="mb-4">
          <label className="block text-sm font-bold mb-2">Category</label>
          <select
            className="shadow border rounded w-full py-2 px-3 text-white bg-black"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            required
          >
            <option value="">Select category</option>
            <option value="1">morning </option>
            <option value="2">afternoon</option>
            <option value="3">evening</option>


      
  
          </select>
        </div>

        <button
          className={
            editMode
              ? "bg-yellow-400 text-black px-5 py-2 rounded"
              : "bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded"
          }
          type="submit"
        >
          {editMode ? "Update Todo" : "Add Todo"}
        </button>
      </form>

      <div className="overflow-x-auto shadow-md rounded-lg mt-10">
        <h2 className="text-2xl font-bold mb-4 text-black">Todo List</h2>

        <table className="w-full text-sm text-left text-black">
          <thead className="text-xs uppercase bg-orange-500 text-white">
            <tr>
              <th className="py-3 px-6">Title</th>
              <th className="py-3 px-6">descreption</th>
              <th className="py-3 px-6">Due Date</th>
              <th className="py-3 px-6">Category</th>
              <th className="py-3 px-6">complete</th>
              <th className="py-3 px-6">Actions</th>
            </tr>
          </thead>

          <tbody>
            {todos.map((todo) => {
              return (
                <tr key={todo.id} className="bg-white border-b">
                  <td className="py-4 px-6"> {todo.title}</td>
                  <td className="py-4 px-6"> {todo.description}</td>
                  <td className="py-4 px-6"> {todo.dueDate}</td>
                  <td className="py-4 px-6"> {todo.category.name}</td>
                  <td className="py-4 px-6"> {todo.completed ? "done/completed" : "pending"}</td>

                  <td className="py-4 px-6">
                    <Link
                      to={`/todo/${todo.id}`}
                      className="bg-orange-500 text-white px-4 py-2 rounded mr-2"
                    >
                      View more
                    </Link>

                    <button
                       onClick={() => {
                        setEditMode(true);
                        setTodoId(todo.id);
                        setTitle(todo.title);
                        setDescription(todo.description);
                        setDueDate(todo.dueDate);
                        setCategoryId(todo.category.name);
                      }}
                      type="button"
                       className="bg-yellow-400 text-black px-4 py-2 rounded mr-2">
                      Update
                    </button>

                    <button
                      onClick={() => deleteTodo(todo.id)}
                      type="button"
                      className="bg-black text-white px-4 py-2 rounded">
  
              
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashbaord;