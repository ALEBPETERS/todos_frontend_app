import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { storeContext } from "../context/storecontext";
import { toast } from "react-toastify";
import Loading from "../layout/Loading";
import { motion, AnimatePresence } from "framer-motion";

function Dashbaord() {
  const [editMode, setEditMode] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showTodos, setShowTodos] = useState(false);

  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");


  const { getAllTodos, todos, apiurl, token, isLoading, setIsLoading } =
    useContext(storeContext);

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
        setIsLoading(false);
        return;
      }

      await getAllTodos();
      toast.success("Todo deleted successfully!");
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  }

  async function updateTodo() {
    try {
      setIsLoading(true);
      const response = await fetch(`${apiurl}/todo/update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          description,
          dueDate: new Date(dueDate).toISOString(),
          categoryid: Number(categoryId),
          todoId: Number(todoId),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message);
        setIsLoading(false);
        return;
      }

      clearInput();
      setEditMode(false);
      setShowForm(false);
      await getAllTodos();
      toast.success("Todo updated successfully!");
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  }

  async function createtodo() {
    try {
      setIsLoading(true);

      const response = await fetch(`${apiurl}/todo/create`, {
        method: "post",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          dueDate: new Date(dueDate).toISOString(),
          description,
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
      setShowForm(false);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
  }

  function clearInput() {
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

  if (isLoading) return <Loading />;

  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-8">

      <br /><br /><br /><br /><br /><br />
      {/* Animated Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h1 className="text-3xl md:text-5xl font-extrabold text-orange-500">
          WELCOME TO YOUR TODO DASHBOARD
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-3 text-yellow-400 text-lg"
        >
          Stay focused. Stay consistent. Build your future one task at a time and never give up.
        </motion.p>
      </motion.div>

      {/* Buttons */}
      <div className="flex flex-col md:flex-row justify-center gap-4 mb-8">
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-xl font-semibold"
        >
          {showForm ? "Close Form" : "Add Todo"}
        </button>

        <button
          onClick={() => setShowTodos(!showTodos)}
          className="bg-yellow-400 text-black px-6 py-3 rounded-xl font-semibold"
        >
          {showTodos ? "Hide Todos" : "View Todos"}
        </button>
      </div>

      {/* Form */}
      <AnimatePresence>
        {showForm && (
          <motion.form
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onSubmit={editMode ? updateTodo : submitHandler}
            className="bg-gray-900 border border-orange-500 rounded-2xl p-6 mb-10 w-full md:w-1/2 mx-auto shadow-lg"
          >
            <h2 className="text-xl font-bold mb-4 text-orange-400">
              {editMode ? "Update Todo" : "Add Todo"}
            </h2>

            <input
              className="w-full mb-3 p-3 rounded bg-black border border-yellow-400"
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <input
              className="w-full mb-3 p-3 rounded bg-black border border-yellow-400"
              type="date"
              value={dueDate ? dueDate.split("T")[0] : ""}
              onChange={(e) => setDueDate(e.target.value)}
              required
            />

            <textarea
              className="w-full mb-3 p-3 rounded bg-black border border-yellow-400"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />

            <select
              className="w-full mb-4 p-3 rounded bg-black border border-yellow-400"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              required
            >
              <option value="">Select category</option>
              <option value="1">morning</option>
              <option value="2">afternoon</option>
              <option value="3">evening</option>
            </select>

            <button className="w-full bg-orange-500 py-3 rounded-xl font-bold">
              {editMode ? "Update" : "Create"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Todo Cards */}
      <AnimatePresence>
        {showTodos && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {todos.map((todo) => (
              <motion.div
                key={todo.id}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-900 border border-orange-500 rounded-2xl p-5 shadow-lg"
              >
                <h3 className="font-bold text-lg text-orange-400 mb-2">
                  {todo.title}
                </h3>
                <p className="text-sm text-gray-300 mb-2">
                  {todo.description}
                </p>
                <p className="text-sm text-yellow-400">📅 {todo.dueDate}</p>
                <p className="text-sm text-yellow-400">{todo.category.name}</p>
                <p className="text-sm mb-3">
              {todo.completed ? "✅ Done" : "⏳ Pending"}
                </p>

                <div className="flex flex-wrap gap-2">
                  <Link
                    to={`/todo/${todo.id}`}
                    className="bg-orange-500 px-3 py-1 rounded"
                  >
                    View
                  </Link>

                  <button
                    onClick={() => {
                      setEditMode(true);
                      setShowForm(true);
                      setTodoId(todo.id);
                      setTitle(todo.title);
                      setDescription(todo.description);
                      setDueDate(todo.dueDate);
                      setCategoryId(todo.category.name);
                    }}
                    className="bg-yellow-400 text-black px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="bg-black border border-yellow-400 px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Dashbaord;